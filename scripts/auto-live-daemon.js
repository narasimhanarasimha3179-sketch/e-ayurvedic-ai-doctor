const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const STATE_DIR = path.join(process.env.LOCALAPPDATA || process.env.TEMP || ROOT_DIR, 'e-ayurveda');
const PID_FILE = path.join(STATE_DIR, 'daemon.pid');
const LOG_FILE = path.join(STATE_DIR, 'daemon.log');
const MAX_LOG_BYTES = 2 * 1024 * 1024;

fs.mkdirSync(STATE_DIR, { recursive: true });

function log(tag, msg) {
  const line = `[${new Date().toISOString()}] [${tag}] ${msg}\n`;
  try {
    if (fs.existsSync(LOG_FILE) && fs.statSync(LOG_FILE).size > MAX_LOG_BYTES) {
      const content = fs.readFileSync(LOG_FILE, 'utf8');
      fs.writeFileSync(LOG_FILE, content.slice(-Math.floor(MAX_LOG_BYTES / 2)));
    }
    fs.appendFileSync(LOG_FILE, line);
  } catch {}
}

function isPidAlive(pid) {
  if (!pid || Number.isNaN(Number(pid))) return false;
  try {
    process.kill(Number(pid), 0);
    return true;
  } catch {
    return false;
  }
}

function ensureSingleInstance() {
  if (fs.existsSync(PID_FILE)) {
    const existingPid = parseInt(fs.readFileSync(PID_FILE, 'utf8').trim(), 10);
    if (existingPid && existingPid !== process.pid && isPidAlive(existingPid)) {
      log('SUPERVISOR', `Already running under PID ${existingPid}. Exiting duplicate launcher.`);
      process.exit(0);
    }
  }
  fs.writeFileSync(PID_FILE, String(process.pid));
}

function checkPortInUse(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${port}/`, { timeout: 1500 }, (res) => {
      res.resume();
      resolve(true);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });
}

function resolveLocalTunnelBin() {
  const candidates = [
    path.join(process.env.APPDATA || '', 'npm', 'node_modules', 'localtunnel', 'bin', 'lt.js'),
    path.join(ROOT_DIR, 'node_modules', 'localtunnel', 'bin', 'lt.js'),
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

const children = new Set();
let shuttingDown = false;

function superviseProcess(name, cmd, args, cwd, restartDelayMs = 3000) {
  if (shuttingDown) return;

  log(name, `Starting: ${cmd} ${args.join(' ')}`);
  const child = spawn(cmd, args, {
    cwd,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env },
  });

  children.add(child);

  child.stdout.on('data', (chunk) => {
    const text = chunk.toString().trim();
    if (text) log(name, text);
  });

  child.stderr.on('data', (chunk) => {
    const text = chunk.toString().trim();
    if (text) log(`${name}:ERR`, text);
  });

  child.on('exit', (code, signal) => {
    children.delete(child);
    log(name, `Exited (code=${code}, signal=${signal}).`);
    if (!shuttingDown) {
      setTimeout(() => superviseProcess(name, cmd, args, cwd, restartDelayMs), restartDelayMs);
    }
  });
}

async function start() {
  ensureSingleInstance();
  log('SUPERVISOR', `Auto-live daemon started (PID ${process.pid}) in ${ROOT_DIR}`);

  // Start Backend API if port 5000 is free
  const backendUp = await checkPortInUse(5000);
  if (!backendUp) {
    superviseProcess(
      'BACKEND',
      process.execPath,
      [path.join(ROOT_DIR, 'apps', 'backend', 'dist', 'server.js')],
      ROOT_DIR,
      3000
    );
  } else {
    log('BACKEND', 'Port 5000 already responding; leaving active backend untouched.');
  }

  // Start Web Portal if port 3000 is free
  const webUp = await checkPortInUse(3000);
  if (!webUp) {
    superviseProcess(
      'WEB',
      process.execPath,
      [path.join(ROOT_DIR, 'apps', 'web', 'server.js')],
      path.join(ROOT_DIR, 'apps', 'web'),
      3000
    );
  } else {
    log('WEB', 'Port 3000 already responding; leaving active web portal untouched.');
  }

  // Give local servers 2 seconds to bind before attaching tunnels
  setTimeout(() => {
    const ltBin = resolveLocalTunnelBin();
    if (ltBin) {
      superviseProcess('API-TUNNEL', process.execPath, [ltBin, '--port', '5000', '--subdomain', 'e-ayurveda-api'], ROOT_DIR, 4000);
      superviseProcess('WEB-TUNNEL', process.execPath, [ltBin, '--port', '3000', '--subdomain', 'e-ayurveda-portal'], ROOT_DIR, 4000);
    } else {
      log('TUNNEL', 'Global localtunnel binary not found; trying npx fallback.');
      superviseProcess('API-TUNNEL', 'npx.cmd', ['--yes', 'localtunnel', '--port', '5000', '--subdomain', 'e-ayurveda-api'], ROOT_DIR, 5000);
      superviseProcess('WEB-TUNNEL', 'npx.cmd', ['--yes', 'localtunnel', '--port', '3000', '--subdomain', 'e-ayurveda-portal'], ROOT_DIR, 5000);
    }
  }, 2000);
}

function cleanup() {
  shuttingDown = true;
  for (const child of children) {
    try { child.kill(); } catch {}
  }
  try {
    if (fs.existsSync(PID_FILE)) fs.unlinkSync(PID_FILE);
  } catch {}
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

start();

const os = require('os');
const { spawn, execSync } = require('child_process');

// 1. Clean up any zombie processes holding port 8085
try {
  const stdout = execSync('netstat -ano | findstr :8085', { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
  const lines = stdout.trim().split('\n');
  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    const pid = parseInt(parts[parts.length - 1], 10);
    if (pid && pid !== process.pid) {
      try { process.kill(pid, 'SIGKILL'); } catch (e) {}
    }
  }
} catch (e) {
  // Port is clean
}

// 2. Auto-detect real Wi-Fi / LAN IP (ignore 127.* loopback and 169.254.* link-local)
const nets = os.networkInterfaces();
let lanIp = '127.0.0.1';

// Prioritize Wi-Fi interface if present
const sortedKeys = Object.keys(nets).sort((a, b) => {
  if (a.toLowerCase().includes('wi-fi')) return -1;
  if (b.toLowerCase().includes('wi-fi')) return 1;
  return 0;
});

for (const name of sortedKeys) {
  for (const net of nets[name]) {
    if (net.family === 'IPv4' && !net.internal && !net.address.startsWith('169.254.')) {
      lanIp = net.address;
      break;
    }
  }
  if (lanIp !== '127.0.0.1') break;
}

console.log('====================================================');
console.log('🌿 E-AYURVEDIC AI DOCTOR - MOBILE DEV SERVER');
console.log(`📡 Detected Wi-Fi IP: ${lanIp}`);
console.log(`📲 Connecting URL: exp://${lanIp}:8085`);
console.log('====================================================\n');

// Force Expo / Metro to announce the true LAN IP instead of 127.0.0.1
process.env.REACT_NATIVE_PACKAGER_HOSTNAME = lanIp;
process.env.EXPO_DEVTOOLS_LISTEN_ADDRESS = '0.0.0.0';

// Run expo start on port 8085 in LAN mode
const child = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['expo', 'start', '--lan', '--port', '8085', '--clear'], {
  stdio: 'inherit',
  env: process.env,
  cwd: __dirname,
  shell: true
});

child.on('exit', (code) => {
  process.exit(code || 0);
});

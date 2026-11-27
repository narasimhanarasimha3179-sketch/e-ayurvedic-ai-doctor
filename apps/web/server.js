const express = require('express');
const path = require('path');

const app = express();
const DEFAULT_PORT = parseInt(process.env.PORT || '3000', 10);
const PUBLIC_DIR = path.join(__dirname, 'public');

// Serve static assets
app.use(express.static(PUBLIC_DIR));

// Fallback to index.html for Single Page Application routing
app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

function tryListen(port) {
  const server = app.listen(port, () => {
    console.log('========================================================');
    console.log(`🌿 E-AYURVEDIC AI DOCTOR WEB PORTAL RUNNING`);
    console.log(`🌐 Website URL: http://localhost:${port}`);
    console.log(`📱 Responsive on: Desktop, Tablet & Mobile Browsers`);
    console.log('========================================================');
  });

  server.once('error', (err) => {
    if ((err.code === 'EACCES' || err.code === 'EADDRINUSE') && port < DEFAULT_PORT + 10) {
      console.warn(`[Web Server] Port ${port} restricted or in use (${err.code}). Trying fallback port ${port + 1}...`);
      tryListen(port + 1);
    } else {
      console.error('[Web Server] Fatal error starting server:', err);
      process.exit(1);
    }
  });
}

tryListen(DEFAULT_PORT);

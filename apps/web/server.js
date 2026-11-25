const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Serve static assets
app.use(express.static(PUBLIC_DIR));

// Fallback to index.html for Single Page Application routing
app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log('========================================================');
  console.log(`🌿 E-AYURVEDIC AI DOCTOR WEB PORTAL RUNNING`);
  console.log(`🌐 Website URL: http://localhost:${PORT}`);
  console.log(`📱 Responsive on: Desktop, Tablet & Mobile Browsers`);
  console.log('========================================================');
});

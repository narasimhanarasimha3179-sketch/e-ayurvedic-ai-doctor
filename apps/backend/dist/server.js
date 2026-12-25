"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "app", {
  enumerable: true,
  get: function () {
    return _app.default;
  }
});
exports.server = void 0;
var _http = _interopRequireDefault(require("http"));
var _ws = require("ws");
var _app = _interopRequireDefault(require("./app"));
var _env = require("./config/env");
var _db = require("./config/db");
var _seed = require("./services/seed.service");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const server = exports.server = _http.default.createServer(_app.default);

// WebRTC Signaling Server
const wss = new _ws.WebSocketServer({
  server
});
wss.on('error', () => {
  // Handled by HTTP server listen error handler for fallback
});
const rooms = new Map();
wss.on('connection', ws => {
  let currentRoom = null;
  ws.on('message', message => {
    try {
      const data = JSON.parse(message.toString());
      const {
        type,
        roomId,
        payload
      } = data;
      if (type === 'join') {
        currentRoom = roomId;
        if (!rooms.has(roomId)) {
          rooms.set(roomId, new Set());
        }
        rooms.get(roomId).add(ws);

        // Notify others in room
        const clients = rooms.get(roomId);
        clients.forEach(client => {
          if (client !== ws && client.readyState === _ws.WebSocket.OPEN) {
            client.send(JSON.stringify({
              type: 'user_joined'
            }));
          }
        });
      } else if (type === 'signal' && currentRoom) {
        // Forward WebRTC SDP offer, answer, or ICE candidate to peer
        const clients = rooms.get(currentRoom);
        if (clients) {
          clients.forEach(client => {
            if (client !== ws && client.readyState === _ws.WebSocket.OPEN) {
              client.send(JSON.stringify({
                type: 'signal',
                payload
              }));
            }
          });
        }
      }
    } catch (err) {
      console.error('[WebRTC WebSocket] Error handling message:', err);
    }
  });
  ws.on('close', () => {
    if (currentRoom && rooms.has(currentRoom)) {
      const clients = rooms.get(currentRoom);
      clients.delete(ws);
      if (clients.size === 0) {
        rooms.delete(currentRoom);
      } else {
        clients.forEach(client => {
          if (client.readyState === _ws.WebSocket.OPEN) {
            client.send(JSON.stringify({
              type: 'user_left'
            }));
          }
        });
      }
    }
  });
});
async function startServer() {
  try {
    // 1. Database Connection (MongoDB Atlas)
    await (0, _db.connectDB)();

    // 2. Initial Data Seeding (Admin, Doctors, Medicines, Plants, Articles, RAG chunks)
    await (0, _seed.seedInitialData)();

    // 3. Start listening with automatic port fallback if port is locked
    const tryListen = port => {
      server.listen(port, () => {
        console.log('====================================================');
        console.log(`🌿 E-AYURVEDIC AI DOCTOR SYSTEM SERVER STARTED`);
        console.log(`📡 HTTP Server: http://localhost:${port}`);
        console.log(`🌐 API Endpoint: http://localhost:${port}${_env.env.API_PREFIX}`);
        console.log(`📹 WebRTC Signaling: ws://localhost:${port}`);
        console.log(`🌱 Environment: ${_env.env.NODE_ENV}`);
        console.log('====================================================');
      });
      server.once('error', err => {
        if ((err.code === 'EADDRINUSE' || err.code === 'EACCES') && port < _env.env.PORT + 10) {
          console.warn(`[Backend Server] Port ${port} busy or restricted (${err.code}). Trying fallback port ${port + 1}...`);
          tryListen(port + 1);
        } else {
          console.error('[Server] Fatal bootstrap error:', err);
          process.exit(1);
        }
      });
    };
    tryListen(_env.env.PORT);
  } catch (error) {
    console.error('[Server] Fatal bootstrap error:', error);
    process.exit(1);
  }
}
startServer();
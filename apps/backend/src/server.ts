import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import app from './app';
import { env } from './config/env';
import { connectDB } from './config/db';
import { seedInitialData } from './services/seed.service';

const server = http.createServer(app);

// WebRTC Signaling Server
const wss = new WebSocketServer({ server });
wss.on('error', () => {
  // Handled by HTTP server listen error handler for fallback
});
const rooms = new Map<string, Set<WebSocket>>();

wss.on('connection', (ws: WebSocket) => {
  let currentRoom: string | null = null;

  ws.on('message', (message: string) => {
    try {
      const data = JSON.parse(message.toString());
      const { type, roomId, payload } = data;

      if (type === 'join') {
        currentRoom = roomId;
        if (!rooms.has(roomId)) {
          rooms.set(roomId, new Set());
        }
        rooms.get(roomId)!.add(ws);

        // Notify others in room
        const clients = rooms.get(roomId)!;
        clients.forEach((client) => {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({ type: 'user_joined' }));
          }
        });
      } else if (type === 'signal' && currentRoom) {
        // Forward WebRTC SDP offer, answer, or ICE candidate to peer
        const clients = rooms.get(currentRoom);
        if (clients) {
          clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({ type: 'signal', payload }));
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
      const clients = rooms.get(currentRoom)!;
      clients.delete(ws);
      if (clients.size === 0) {
        rooms.delete(currentRoom);
      } else {
        clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({ type: 'user_left' }));
          }
        });
      }
    }
  });
});

async function startServer(): Promise<void> {
  try {
    // 1. Database Connection (MongoDB Atlas)
    await connectDB();

    // 2. Initial Data Seeding (Admin, Doctors, Medicines, Plants, Articles, RAG chunks)
    await seedInitialData();

    // 3. Start listening with automatic port fallback if port is locked
    const tryListen = (port: number) => {
      server.listen(port, () => {
        console.log('====================================================');
        console.log(`🌿 E-AYURVEDIC AI DOCTOR SYSTEM SERVER STARTED`);
        console.log(`📡 HTTP Server: http://localhost:${port}`);
        console.log(`🌐 API Endpoint: http://localhost:${port}${env.API_PREFIX}`);
        console.log(`📹 WebRTC Signaling: ws://localhost:${port}`);
        console.log(`🌱 Environment: ${env.NODE_ENV}`);
        console.log('====================================================');
      });

      server.once('error', (err: any) => {
        if ((err.code === 'EADDRINUSE' || err.code === 'EACCES') && port < env.PORT + 10) {
          console.warn(`[Backend Server] Port ${port} busy or restricted (${err.code}). Trying fallback port ${port + 1}...`);
          tryListen(port + 1);
        } else {
          console.error('[Server] Fatal bootstrap error:', err);
          process.exit(1);
        }
      });
    };

    tryListen(env.PORT);
  } catch (error) {
    console.error('[Server] Fatal bootstrap error:', error);
    process.exit(1);
  }
}

startServer();

export { server, app };

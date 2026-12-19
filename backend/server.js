import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import streamRoutes from './routes/streamRoutes.js';
import Stream from './models/Stream.js';

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

app.set('io', io);
app.use(cors());
app.use(express.json());
app.use('/api/streams', streamRoutes);

io.on('connection', (socket) => {
  // 1. Viewer joins a specific stream room
  socket.on('join-room', (streamId) => {
    socket.join(streamId);
    socket.viewerStreamId = streamId;

    const count = io.sockets.adapter.rooms.get(streamId)?.size || 0;
    io.to(streamId).emit('viewer-count', count);
    io.to(`host-${streamId}`).emit('viewer-count', count);
  });

  // 2. Broadcaster joins a separate host room (so they aren't counted as a viewer)
  socket.on('register-broadcaster', (streamId) => {
    socket.streamId = streamId;
    socket.join(`host-${streamId}`);

    const count = io.sockets.adapter.rooms.get(streamId)?.size || 0;
    io.to(`host-${streamId}`).emit('viewer-count', count);
  });

  // 3. Handle tab close / internet drop automatically
  socket.on('disconnect', async () => {
    if (socket.viewerStreamId) {
      const count = io.sockets.adapter.rooms.get(socket.viewerStreamId)?.size || 0;
      io.to(socket.viewerStreamId).emit('viewer-count', count);
      io.to(`host-${socket.viewerStreamId}`).emit('viewer-count', count);
    }

    if (socket.streamId) {
      await Stream.findByIdAndUpdate(socket.streamId, { isLive: false });
      io.emit('streams-updated');
      io.to(socket.streamId).emit('stream-ended');
      console.log(`Ghost stream ${socket.streamId} cleaned up automatically!`);
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
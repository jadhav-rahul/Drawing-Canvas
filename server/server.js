const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for simplicity suitable for a basic demo
    }
});

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// Store connected users (optional, for debugging/logging)
let connectedUsers = 0;

io.on('connection', (socket) => {
    connectedUsers++;
    console.log(`User connected. Total users: ${connectedUsers}`);

    // Listen for 'drawing' events from the client
    // Data contains: { x0, y0, x1, y1, color, size }
    socket.on('drawing', (data) => {
        // Broadcast the drawing data to all OTHER connected clients
        // sending to all clients except sender
        socket.broadcast.emit('drawing', data);
    });

    socket.on('disconnect', () => {
        connectedUsers--;
        console.log(`User disconnected. Total users: ${connectedUsers}`);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

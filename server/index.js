const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

app.use(express.json());

// In-memory store for pre-key bundles
const preKeyBundles = {};

app.get('/', (req, res) => {
  res.send('<h1>Hello world</h1>');
});

app.post('/prekey-bundle', (req, res) => {
  const { userId, preKeyBundle } = req.body;
  preKeyBundles[userId] = preKeyBundle;
  res.status(200).send({ message: 'Pre-key bundle stored' });
});

app.get('/prekey-bundle/:userId', (req, res) => {
  const { userId } = req.params;
  const preKeyBundle = preKeyBundles[userId];
  if (preKeyBundle) {
    res.status(200).send({ preKeyBundle });
  } else {
    res.status(404).send({ message: 'Pre-key bundle not found' });
  }
});

io.on('connection', (socket) => {
  console.log('a user connected');

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });

  socket.on('chat message', (msg) => {
    // In a real app, you would look up the recipient's socket
    // and send the message only to them.
    io.emit('chat message', msg);
  });
});

server.listen(3000, () => {
  console.log('listening on *:3000');
});
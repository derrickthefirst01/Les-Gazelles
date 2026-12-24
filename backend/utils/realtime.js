let io = null;

function setIO(server) {
  io = server;
}

function broadcastPhotos(action, id) {
  if (!io) return;
  io.emit('photos:changed', { action, id: id ? String(id) : null, at: new Date().toISOString() });
}

module.exports = { setIO, broadcastPhotos };

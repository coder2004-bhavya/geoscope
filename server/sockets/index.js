const logger = require('../utils/logger');

const setupSockets = (io) => {
  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id}`);

    // Join region-specific rooms
    socket.on('subscribe-region', (region) => {
      socket.join(`region:${region}`);
      logger.debug(`${socket.id} subscribed to region: ${region}`);
    });

    socket.on('unsubscribe-region', (region) => {
      socket.leave(`region:${region}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Client disconnected: ${socket.id}`);
    });
  });

  // Helper methods to broadcast events
  io.broadcastAlert = (alert) => {
    io.emit('breaking-alert', alert);
    if (alert.region) {
      io.to(`region:${alert.region}`).emit('region-alert', alert);
    }
  };

  io.broadcastNewArticle = (article) => {
    io.emit('new-article', article);
    if (article.region) {
      io.to(`region:${article.region}`).emit('region-article', article);
    }
  };

  io.broadcastConflictUpdate = (conflict) => {
    io.emit('conflict-update', conflict);
  };

  return io;
};

module.exports = setupSockets;

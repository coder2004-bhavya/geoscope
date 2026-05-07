const Redis = require('ioredis');
const logger = require('../utils/logger');

let redis = null;

const getRedis = () => {
  if (!redis) {
    try {
      redis = new Redis({
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: process.env.REDIS_PORT || 6379,
        maxRetriesPerRequest: null,
        retryStrategy: (times) => {
          if (times > 3) {
            logger.warn('Redis connection failed after 3 retries, running without Redis');
            return null;
          }
          return Math.min(times * 200, 2000);
        },
      });

      redis.on('connect', () => logger.info('Redis Connected'));
      redis.on('error', (err) => logger.warn(`Redis Error: ${err.message}`));
    } catch (err) {
      logger.warn(`Redis init failed: ${err.message}`);
      redis = null;
    }
  }
  return redis;
};

module.exports = { getRedis };

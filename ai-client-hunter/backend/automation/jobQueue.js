const { Queue } = require('bullmq');
const Redis = require('ioredis');

// Connect to Redis for BullMQ (assuming local Redis for this build, configurable via ENV)
const redisOptions = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null, // Required by BullMQ
};

const connection = new Redis(redisOptions);

// Define Job Queues
const scrapingQueue = new Queue('scrapingJob', { connection });
const processingQueue = new Queue('processingJob', { connection });
const messageQueue = new Queue('messageGenerationJob', { connection });
const outreachQueue = new Queue('outreachJob', { connection });

module.exports = {
  connection,
  scrapingQueue,
  processingQueue,
  messageQueue,
  outreachQueue
};

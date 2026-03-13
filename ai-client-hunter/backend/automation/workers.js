const { Worker } = require('bullmq');
const { connection, processingQueue, messageQueue, outreachQueue } = require('./jobQueue');
const chalk = require('chalk');

// Note: These imports will exist once implemented
const { runScrapers } = require('../scrapers/shopeeScraper'); // Mocking one entry point for both
const { processLeads } = require('../services/leadProcessor');
const { generateMessages, executeOutreach } = require('../services/outreachService');

function startWorkers() {
  console.log(chalk.magenta('⚙️ Queue jobs running - Workers ready'));

  // 1. Scraping
  new Worker('scrapingJob', async (job) => {
    console.log(chalk.blue('\n🔍 Scraping marketplace sellers...'));
    
    try {
      await runScrapers();
      // Pass to next stage
      await processingQueue.add('processLeads', { from: 'scrapingJob' });
    } catch (err) {
      console.error(chalk.red('Scraping Error:'), err.message);
    }
  }, { connection });

  // 2. Processing & Scoring
  new Worker('processingJob', async (job) => {
    console.log(chalk.blue('\n⚙️ Processing leads...'));
    
    try {
      await processLeads();
      await messageQueue.add('generateMessages', { from: 'processingJob' });
    } catch (err) {
      console.error(chalk.red('Processing Error:'), err.message);
    }
  }, { connection });

  // 3. Message Generation
  new Worker('messageGenerationJob', async (job) => {
    console.log(chalk.blue('\n✍️ Generating AI outreach messages...'));
    
    try {
      await generateMessages();
      await outreachQueue.add('attemptOutreach', { from: 'messageGenerationJob' });
    } catch (err) {
      console.error(chalk.red('Message Generation Error:'), err.message);
    }
  }, { connection });

  // 4. Outreach Execution
  new Worker('outreachJob', async (job) => {
    console.log(chalk.blue('\n🚀 Executing AI decision engine for outreach...'));
    
    try {
      await executeOutreach();
    } catch (err) {
      console.error(chalk.red('Outreach Error:'), err.message);
    }
  }, { connection });
}

module.exports = { startWorkers };

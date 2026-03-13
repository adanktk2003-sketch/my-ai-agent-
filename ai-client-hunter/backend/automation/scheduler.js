const cron = require('node-cron');
const { scrapingQueue } = require('./jobQueue');
const chalk = require('chalk');

function initScheduler() {
  console.log(chalk.yellow('⏳ Scheduler initialized - Cron set to every 6 hours'));
  
  // Run every 6 hours
  cron.schedule('0 */6 * * *', async () => {
    console.log(chalk.cyan('\n⏰ [CRON] Triggered autonomous pipeline...'));
    
    // Kick off the pipeline
    await scrapingQueue.add('startScraping', { trigger: 'cron', timestamp: Date.now() });
  });
}

module.exports = { initScheduler };

/**
 * INDEX.JS — Production-Style pipeline Orchestrator
 */
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

// Import Modules
const { scrapeShopeeSellers } = require('./scrapers/shopeeScraper');
const { scrapeTikTokSellers } = require('./scrapers/tiktokScraper');
const { processRawSellers } = require('./services/leadProcessor');
const { findContactsForAll } = require('./services/contactFinder');
const { scoreAllLeads } = require('./agents/leadScorer');
const { segmentAllLeads } = require('./agents/leadSegmenter');
const { generateMessages } = require('./outreach/messageGenerator');

// File Paths
const SELLERS_DATA_PATH = path.join(__dirname, 'data', 'sellers.json');
const CRM_PATH = path.join(__dirname, 'crm', 'leads.json');

async function runPipeline() {
  console.clear();
  console.log(chalk.cyan.bold('\n  ╔══════════════════════════════════════════════════════╗'));
  console.log(chalk.cyan.bold('  ║       🤖  AI CLIENT HUNTING AGENT PRO              ║'));
  console.log(chalk.cyan.bold('  ╚══════════════════════════════════════════════════════╝\n'));

  try {
    // 1. Scraping Layer
    const shopeeRaw = await scrapeShopeeSellers();
    const tiktokRaw = await scrapeTikTokSellers();
    const allRaw = [...shopeeRaw, ...tiktokRaw];
    await fs.ensureDir(path.dirname(SELLERS_DATA_PATH));
    await fs.writeJson(SELLERS_DATA_PATH, allRaw, { spaces: 2 });

    // 2. Data Processing
    const uniqueSellers = processRawSellers(allRaw);

    // 3. Lead Qualification (Scoring)
    const scoredLeads = scoreAllLeads(uniqueSellers);

    // 4. Lead Segmentation
    const { all: segmented } = segmentAllLeads(scoredLeads);

    // 5. Contact Finding (Enrichment)
    const enrichedLeads = await findContactsForAll(segmented);

    // 6. AI Outreach Generation
    const leadsWithMessages = await generateMessages(enrichedLeads, { qualifiedOnly: true });

    // 7. CRM Sync
    // Merge qualified leads (with messages) and others
    const messageIds = new Set(leadsWithMessages.map(l => l.id));
    const finalLeads = [
      ...leadsWithMessages,
      ...enrichedLeads.filter(l => !messageIds.has(l.id)).map(l => ({
        ...l,
        generatedMessage: null,
        contactStatus: 'Skipped'
      }))
    ];

    await fs.ensureDir(path.dirname(CRM_PATH));
    await fs.writeJson(CRM_PATH, finalLeads, { spaces: 2 });

    console.log(chalk.green.bold('\n  ✅  System Ready! Pipeline completed successfully.'));
    console.log(chalk.dim('  🚀  Run: npm run dev to start the API server\n'));

  } catch (err) {
    console.error(chalk.red('\n  ❌ Pipeline failed:'), err.message);
  }
}

runPipeline();

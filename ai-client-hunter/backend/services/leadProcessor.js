const Lead = require('../models/Lead');
const { calculateScore } = require('../agents/leadScorer');
const { segmentLead } = require('../agents/leadSegmenter');
const { findContactInfo } = require('./contactFinder');
const chalk = require('chalk');

async function processLeads() {
  console.log(chalk.gray('  -> Cleaning and normalizing lead records...'));
  
  // Find leads that need processing
  const rawLeads = await Lead.find({ category: 'Unscored' });
  console.log(chalk.gray(`  -> Found ${rawLeads.length} new leads to process.`));

  for (let lead of rawLeads) {
    // 1. Scoring
    lead.score = calculateScore(lead);
    
    // 2. Segmentation
    lead.category = segmentLead(lead.score);
    
    // 3. Contact Extraction
    const contacts = await findContactInfo(lead.storeName);
    lead.email = contacts.email;
    lead.instagram = contacts.instagram;
    lead.website = contacts.website;
    
    await lead.save();
    console.log(chalk.gray(`  -> Processed ${lead.storeName} [Score: ${lead.score}, Segment: ${lead.category}]`));
  }
  
  return true;
}

module.exports = { processLeads };

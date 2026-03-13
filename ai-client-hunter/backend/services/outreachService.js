const Lead = require('../models/Lead');
const { determineOutreachAction } = require('../agents/decisionEngine');
const chalk = require('chalk');

async function generateMessages() {
  console.log(chalk.gray('  -> Finding leads that need AI messages...'));
  
  const targets = await Lead.find({ 
    category: { $ne: 'Unscored' }, 
    generatedMessage: null 
  });
  
  for (let lead of targets) {
    // Simulated OpenAI Message Generation
    lead.generatedMessage = `Hi ${lead.storeName},\n\nI noticed your store is performing strongly on ${lead.platform}.\n\nI help Shopee and TikTok sellers scale their revenue through advanced growth strategies.\n\nWould you be open to a short conversation about expanding your store further?`;
    await lead.save();
    console.log(chalk.gray(`  -> Generated message for ${lead.storeName}`));
  }
}

async function executeOutreach() {
  console.log(chalk.gray('  -> Evaluating leads against Decision Engine...'));
  
  const targets = await Lead.find({ 
    generatedMessage: { $ne: null }, 
    contactStatus: 'Pending' 
  });
  
  for (let lead of targets) {
    const action = determineOutreachAction(lead.score);
    
    if (action === 'Automatic') {
      console.log(chalk.green(`  -> [SEND] Automatically sent WhatsApp/Email to ${lead.storeName} (Score: ${lead.score})`));
      lead.contactStatus = 'Contacted';
    } else if (action === 'Review') {
      console.log(chalk.yellow(`  -> [HOLD] Flagged ${lead.storeName} for manual review (Score: ${lead.score})`));
      lead.contactStatus = 'Review';
    } else {
      console.log(chalk.red(`  -> [IGNORE] Skipping ${lead.storeName} due to low score (${lead.score})`));
      lead.contactStatus = 'Ignored';
    }
    
    await lead.save();
  }
}

module.exports = { generateMessages, executeOutreach };

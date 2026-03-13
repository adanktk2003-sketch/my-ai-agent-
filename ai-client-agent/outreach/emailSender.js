/**
 * EMAIL SENDER — Simulated Outreach Module
 * Simulates sending messages via Email.
 */
const chalk = require('chalk');

async function sendEmailMessage(lead) {
  if (!lead.generatedMessage) return false;

  console.log(chalk.yellow(`  📧 [Email] Sending to ${lead.email}...`));
  
  // Simulate network delay
  await new Promise(r => setTimeout(r, 800));
  
  return {
    success: true,
    channel: 'Email',
    sentAt: new Date().toISOString(),
    status: 'Sent'
  };
}

module.exports = { sendEmailMessage };

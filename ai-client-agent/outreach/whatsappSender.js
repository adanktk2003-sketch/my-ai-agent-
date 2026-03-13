/**
 * WHATSAPP SENDER — Simulated Outreach Module
 * Simulates sending messages via WhatsApp.
 */
const chalk = require('chalk');

async function sendWhatsAppMessage(lead) {
  if (!lead.generatedMessage) return false;

  console.log(chalk.green(`  📱 [WhatsApp] Sending to ${lead.storeName}...`));
  
  // Simulate network delay
  await new Promise(r => setTimeout(r, 800));
  
  return {
    success: true,
    channel: 'WhatsApp',
    sentAt: new Date().toISOString(),
    status: 'Sent'
  };
}

module.exports = { sendWhatsAppMessage };

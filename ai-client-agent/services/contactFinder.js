/**
 * CONTACT FINDER — Lead Enrichment
 * Simulates extraction of contact information like email, website, and social handles.
 */
const chalk = require('chalk');

function enrichLeadWithContacts(lead) {
  // Generate simulated contact data based on store name
  const slug = lead.storeName.toLowerCase().replace(/\s+/g, '');
  
  return {
    ...lead,
    email: `${slug}@gmail.com`,
    website: `https://www.google.com/search?q=${encodeURIComponent(lead.storeName)}`,
    instagram: `https://instagram.com/${slug}`,
    tiktokProfile: lead.platform === 'TikTok' ? lead.storeUrl : `https://tiktok.com/@${slug}`,
    enrichedAt: new Date().toISOString()
  };
}

function findContactsForAll(leads) {
  console.log(chalk.cyan('  📧 Extracting Contacts & Enriching Leads...'));
  const enriched = leads.map(enrichLeadWithContacts);
  console.log(chalk.green(`  ✔  Enriched ${enriched.length} leads with contact information.`));
  return enriched;
}

module.exports = { enrichLeadWithContacts, findContactsForAll };

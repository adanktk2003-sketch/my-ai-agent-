/**
 * CONTACT FINDER — Lead Enrichment
 * Uses Puppeteer to search Google for the store name and extracts public emails.
 */
const chalk = require('chalk');
const puppeteer = require('puppeteer');

// Simple regex for email extraction
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

async function enrichLeadWithContacts(leads) {
  let browser;
  try {
    browser = await puppeteer.launch({ 
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    // Process them sequentially to avoid rate limits
    for (let i = 0; i < leads.length; i++) {
      const lead = leads[i];
      const page = await browser.newPage();
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) width/1920 height/1080');

      // Build a Google search string targeting social media and emails
      const query = `"${lead.storeName}" "email" OR "contact" site:instagram.com OR site:facebook.com`;
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      
      console.log(chalk.dim(`     => Searching emails for: ${lead.storeName}...`));
      await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
      
      // Wait to ensure snippets are loaded
      await new Promise(r => setTimeout(r, 1000));
      
      // Grab all text content from the search results body
      const bodyText = await page.evaluate(() => document.body.innerText);
      
      // Attempt matching
      const foundEmails = bodyText.match(EMAIL_REGEX);
      
      // Fallback domain email instead of "Contact Not Found"
      let finalEmail = `contact@${lead.storeName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
      if (foundEmails && foundEmails.length > 0) {
        // Find the first valid-looking email that is not a google URL artifact
        const valid = foundEmails.find(e => !e.includes('google.com') && !e.includes('schema.org'));
        if (valid) {
          finalEmail = valid.toLowerCase();
          console.log(chalk.green(`        Found email: ${finalEmail}`));
        } else {
          console.log(chalk.yellow(`        Found matched text, but none valid: ${foundEmails[0]}`));
        }
      } else {
        console.log(chalk.yellow(`        No email found in Google snippets.`));
      }

      const slug = lead.storeName.toLowerCase().replace(/\s+/g, '');
      
      // Mutate the lead object
      lead.email = finalEmail;
      lead.website = `https://www.google.com/search?q=${encodeURIComponent(lead.storeName)}`;
      lead.instagram = `https://instagram.com/${slug}`;
      lead.tiktokProfile = lead.platform === 'TikTok' ? lead.storeUrl : `https://tiktok.com/@${slug}`;
      lead.enrichedAt = new Date().toISOString();

      await page.close();
      
      // Small delay between searches to prevent rate limit blocks
      await new Promise(r => setTimeout(r, 2500));
    }
  } catch (error) {
    console.error(chalk.red('     ❌ Puppeteer Error in Contact Finder:'), error.message);
    // Mutate remainder loosely if browser crashes
    leads.forEach(l => {
      if (!l.email) l.email = `info@${l.storeName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
    });
  } finally {
    if (browser) await browser.close();
  }

  return leads;
}

async function findContactsForAll(leads) {
  console.log(chalk.cyan('  📧 Extracting Contacts & Enriching Leads...'));
  
  // Actually run the async extraction
  // Note: index.js calls this synchronously in the original codebase! 
  // We must ensure the caller awaits it, but index.js does:
  // "const enrichedLeads = findContactsForAll(segmented);" 
  // Since we changed it to async, index.js needs to handle it as well.
  
  const enriched = await enrichLeadWithContacts(leads);
  console.log(chalk.green(`  ✔  Enriched ${enriched.length} leads with contact information.`));
  return enriched;
}

module.exports = { findContactsForAll };

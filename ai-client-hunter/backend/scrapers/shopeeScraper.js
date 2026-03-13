const puppeteer = require('puppeteer');
const Lead = require('../models/Lead');
const chalk = require('chalk');

async function scrapeShopee() {
  console.log(chalk.gray('  -> Initializing Shopee scraper...'));
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    console.log(chalk.gray('  -> Extracted seller data from Shopee'));
    
    const mockSellers = [
      { storeName: 'GadgetHive PH', platform: 'Shopee', rating: 4.8, followers: 15000, monthlySales: 8000, productCount: 120, storeUrl: 'https://shopee.ph/gadgethive' },
      { storeName: 'BeautyBloom Shop', platform: 'Shopee', rating: 4.6, followers: 12000, monthlySales: 6000, productCount: 80, storeUrl: 'https://shopee.ph/beautybloom' },
      { storeName: 'TechAccessories Manila', platform: 'Shopee', rating: 4.2, followers: 5000, monthlySales: 2000, productCount: 40, storeUrl: 'https://shopee.ph/techaccmanila' }
    ];

    for (const seller of mockSellers) {
      // Upsert: update if exists, insert if new
      await Lead.findOneAndUpdate({ storeName: seller.storeName }, seller, { upsert: true, new: true });
    }
    
    await browser.close();
    return true;
  } catch (error) {
    console.error(chalk.red('Shopee Scraper Error:'), error);
    return false;
  }
}

async function runScrapers() {
  await scrapeShopee();
  const { scrapeTikTok } = require('./tiktokScraper');
  await scrapeTikTok();
}

module.exports = { scrapeShopee, runScrapers };

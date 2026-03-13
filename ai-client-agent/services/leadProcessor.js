/**
 * LEAD PROCESSOR — Data Cleaning & Normalization
 * Responsible for removing duplicates and structuring the dataset.
 */
const chalk = require('chalk');

function processRawSellers(rawSellers) {
  console.log(chalk.blue('  🧹 Processing Seller Data...'));
  
  if (!Array.isArray(rawSellers)) return [];

  const processed = [];
  const seenIds = new Set();

  for (const seller of rawSellers) {
    // 1. Remove duplicates based on ID or Store Name
    if (seenIds.has(seller.id) || seenIds.has(seller.storeName)) continue;
    
    // 2. Normalize and Clean Data
    const cleaned = {
      ...seller,
      storeName: seller.storeName.trim(),
      followers: parseInt(seller.followers) || 0,
      monthlySales: parseInt(seller.monthlySales) || 0,
      productCount: parseInt(seller.productCount) || 0,
      processedAt: new Date().toISOString()
    };

    processed.push(cleaned);
    seenIds.add(seller.id);
    seenIds.add(seller.storeName);
  }

  console.log(chalk.green(`  ✔  Processed ${processed.length} unique sellers.`));
  return processed;
}

module.exports = { processRawSellers };

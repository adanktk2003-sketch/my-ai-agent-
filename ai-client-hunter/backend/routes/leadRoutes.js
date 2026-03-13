const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const { scrapingQueue, messageQueue, outreachQueue } = require('../automation/jobQueue');

// GET all leads
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.find().sort({ score: -1, createdAt: -1 });
    res.json({ success: true, count: leads.length, leads });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET qualified leads
router.get('/qualified', async (req, res) => {
  try {
    const leads = await Lead.find({ category: 'Qualified Lead' }).sort({ score: -1 });
    res.json({ success: true, count: leads.length, leads });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST Manual Scrape Trigger
router.post('/scrape', async (req, res) => {
  try {
    await scrapingQueue.add('manualScrape', { source: 'api' });
    res.json({ success: true, message: 'Scraping job added to queue' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST Manual Message Generation Trigger
router.post('/generate', async (req, res) => {
  try {
    await messageQueue.add('manualGenerate', { source: 'api' });
    res.json({ success: true, message: 'Message generation job added to queue' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST Manual Outreach Trigger
router.post('/outreach', async (req, res) => {
  try {
    await outreachQueue.add('manualOutreach', { source: 'api' });
    res.json({ success: true, message: 'Outreach execution job added to queue' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;

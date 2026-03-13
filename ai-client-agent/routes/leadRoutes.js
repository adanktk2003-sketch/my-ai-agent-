/**
 * LEAD ROUTES — Express API Routes
 */
const express = require('express');
const router = express.Router();
const fs = require('fs-extra');
const path = require('path');

const CRM_PATH = path.join(__dirname, '../crm', 'leads.json');

// Helper to load crm
async function loadCRM() {
  try {
    return await fs.readJson(CRM_PATH);
  } catch {
    return [];
  }
}

// GET /api/leads
router.get('/', async (req, res) => {
  const leads = await loadCRM();
  res.json({ success: true, count: leads.length, leads });
});

// GET /api/leads/qualified
router.get('/qualified', async (req, res) => {
  const leads = await loadCRM();
  const qualified = leads.filter(l => l.category === 'Qualified Lead');
  res.json({ success: true, count: qualified.length, leads: qualified });
});

module.exports = router;

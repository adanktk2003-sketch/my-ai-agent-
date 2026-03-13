const express = require('express');
const path = require('path');
const fs = require('fs-extra');
const dotenv = require('dotenv');
const chalk = require('chalk');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Import modular routes
const leadRoutes = require('./routes/leadRoutes');

// Import outreach modules
const { sendWhatsAppMessage } = require('./outreach/whatsappSender');
const { sendEmailMessage } = require('./outreach/emailSender');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/leads', leadRoutes);

// Helper to load/save CRM
const CRM_PATH = path.join(__dirname, 'crm', 'leads.json');
async function loadCRM() { return await fs.readJson(CRM_PATH).catch(() => []); }
async function saveCRM(leads) { await fs.writeJson(CRM_PATH, leads, { spaces: 2 }); }

// GET / - Health Check
app.get('/', (req, res) => {
  res.json({
    name: 'AI Client Hunting Agent API',
    status: 'running',
    endpoints: ['/api/leads', '/api/leads/qualified', '/api/generate', '/api/outreach']
  });
});

// POST /api/generate - Trigger AI message generation
app.post('/api/generate', async (req, res) => {
  try {
    const { generateMessages } = require('./outreach/messageGenerator');
    const leads = await loadCRM();
    const updated = await generateMessages(leads, { qualifiedOnly: true });
    
    // Merge back
    const leadMap = new Map(leads.map(l => [l.id, l]));
    updated.forEach(u => leadMap.set(u.id, u));
    
    const finalLeads = Array.from(leadMap.values());
    await saveCRM(finalLeads);
    
    res.json({ success: true, message: 'Messages generated successfully', count: updated.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/outreach - Trigger outreach automation
app.post('/api/outreach', async (req, res) => {
  try {
    const leads = await loadCRM();
    const targets = leads.filter(l => l.category === 'Qualified Lead' && l.generatedMessage && l.contactStatus === 'Pending');
    
    const results = [];
    for (const lead of targets) {
      // Simulate sending via both channels for demo
      const wa = await sendWhatsAppMessage(lead);
      const em = await sendEmailMessage(lead);
      
      lead.contactStatus = 'Contacted';
      lead.lastContactDate = new Date().toISOString();
      lead.outreachChannel = 'WhatsApp/Email';
      lead.replyStatus = 'Waiting';
      lead.engagementScore = Math.floor(Math.random() * 50) + 50; // Initial engagement
      
      results.push({ storeName: lead.storeName, status: 'Sent' });
    }
    
    await saveCRM(leads);
    res.json({ success: true, count: results.length, results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/stats - Dashboard Statistics
app.get('/api/stats', async (req, res) => {
  try {
    const leads = await loadCRM();
    
    const stats = {
      total: leads.length,
      byCategory: {
        qualified: leads.filter(l => l.category === 'Qualified Lead').length,
        potential: leads.filter(l => l.category === 'Potential Lead').length,
        lowValue: leads.filter(l => l.category === 'Low Value Lead').length
      },
      byPlatform: {
        Shopee: leads.filter(l => l.platform === 'Shopee').length,
        TikTok: leads.filter(l => l.platform === 'TikTok').length
      }
    };
    
    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(chalk.cyan('\n╔════════════════════════════════════════════╗'));
  console.log(chalk.cyan('║   🤖 AI Client Hunting Agent — API Server  ║'));
  console.log(chalk.cyan('╚════════════════════════════════════════════╝'));
  console.log(`\n  🚀 Server running at: http://localhost:${PORT}`);
  console.log(chalk.green('\n  Ready to hunt clients! 🎯\n'));
});

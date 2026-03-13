const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const chalk = require('chalk');

// Load environment variables
dotenv.config();

// Imports
const leadRoutes = require('./routes/leadRoutes');
const { initScheduler } = require('./automation/scheduler');
const { startWorkers } = require('./automation/workers');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-client-hunter';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/leads', leadRoutes);

// Database & Service Initialization
async function initializeSystem() {
  console.log(chalk.cyan.bold('\n============================================='));
  console.log(chalk.cyan.bold('    AI CLIENT HUNTING PLATFORM STARTED       '));
  console.log(chalk.cyan.bold('=============================================\n'));
  
  try {
    console.log(chalk.blue('Connecting to database...'));
    await mongoose.connect(MONGODB_URI);
    console.log(chalk.green('✓ Connected to MongoDB'));
    
    // Initialize SaaS Automation
    initScheduler();
    startWorkers();
    
    app.listen(PORT, () => {
      console.log(chalk.green(`✓ System operational. API Server listening on port ${PORT}`));
    });
    
  } catch (error) {
    console.error(chalk.red('Failed to start system:'), error);
    process.exit(1);
  }
}

initializeSystem();

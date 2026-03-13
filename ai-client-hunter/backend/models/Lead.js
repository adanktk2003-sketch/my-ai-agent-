const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  storeName: { type: String, required: true },
  platform: { type: String, enum: ['Shopee', 'TikTok'], required: true },
  storeUrl: { type: String },
  rating: { type: Number, default: 0 },
  followers: { type: Number, default: 0 },
  monthlySales: { type: Number, default: 0 },
  productCount: { type: Number, default: 0 },
  
  // Scored and Segmented
  score: { type: Number, default: 0 },
  category: { 
    type: String, 
    enum: ['Qualified Lead', 'Potential Lead', 'Low Value Lead', 'Unscored'], 
    default: 'Unscored' 
  },
  
  // Contact Info
  email: { type: String, default: null },
  instagram: { type: String, default: null },
  website: { type: String, default: null },
  tiktokProfile: { type: String, default: null },
  
  // AI Outreach
  generatedMessage: { type: String, default: null },
  contactStatus: { 
    type: String, 
    enum: ['Pending', 'Contacted', 'Ignored', 'Review'], 
    default: 'Pending' 
  },
  replyStatus: { type: String, default: 'None' },
  
  createdAt: { type: Date, default: Date.now }
});

// Avoid recompiling model
module.exports = mongoose.models.Lead || mongoose.model('Lead', LeadSchema);

# AI Client Hunting Agent

An AI-powered client discovery and outreach automation system for Shopee & TikTok Shop management consultants.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run the full AI pipeline (CLI)
node index.js

# 3. Start the API server
node server.js
```

## 🤖 What It Does

1. **Loads** marketplace seller data from `data/sellers.json`
2. **Scores** each seller using an AI qualification engine (0–100)
3. **Segments** sellers: Qualified / Potential / Low Value
4. **Generates** personalized outreach messages for qualified leads
5. **Saves** all leads to `crm/leads.json`

## 📁 Project Structure

```
ai-client-agent/
├── data/
│   └── sellers.json          # Marketplace seller dataset (12 sellers)
├── agents/
│   ├── leadScorer.js         # AI lead scoring engine (0–100)
│   └── leadSegmenter.js      # Lead tier segmentation
├── outreach/
│   └── messageGenerator.js   # Personalized message generator
├── crm/
│   └── leads.json            # JSON CRM database
├── server.js                 # Express API server
├── index.js                  # CLI pipeline runner
└── package.json
```

## 📊 Lead Scoring Criteria

| Criterion | Threshold | Points |
|-----------|-----------|--------|
| Rating | > 4.5 stars | +30 |
| Followers | > 10,000 | +25 |
| Monthly Sales | > ₱5,000 | +30 |
| Product Count | > 50 products | +15 |
| **Max Score** | | **100** |

## 🏷️ Lead Segments

| Score | Category | Action |
|-------|----------|--------|
| > 70 | ✅ Qualified Lead | Immediate outreach |
| 50–70 | 🟡 Potential Lead | Nurture & follow-up |
| < 50 | 🔴 Low Value Lead | Archive |

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/leads` | All CRM leads |
| GET | `/qualified` | Qualified leads only |
| GET | `/stats` | CRM statistics |
| POST | `/generate-messages` | Run full AI pipeline |
| PATCH | `/leads/:id/status` | Update contact status |

### Query Parameters for GET /leads
- `?platform=Shopee` — Filter by platform
- `?category=Qualified` — Filter by category
- `?sort=score` — Sort by score (highest first)

## 🔑 Optional: OpenAI Integration

Create a `.env` file to use real GPT-powered messages:

```env
OPENAI_API_KEY=your-openai-api-key-here
PORT=3000
```

Without an API key, the system uses the built-in template engine which generates high-quality personalized messages.

## 📬 Example Outreach Message

```
Hi TrendDrops PH! 👋

I came across your store on TikTok and was genuinely impressed by
your community of 67,000 loyal followers and your remarkable monthly
sales volume of ₱15,000.

I specialize in helping TikTok sellers scale their revenue through
TikTok LIVE selling strategies, viral content hooks, and affiliate
partnerships. My clients typically see a 30–50% increase in monthly
sales within the first 90 days.

Would you be open to a quick 10-minute chat this week?
```

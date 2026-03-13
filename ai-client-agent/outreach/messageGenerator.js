/**
 * ============================================================
 * MESSAGE GENERATOR — AI Outreach Message Engine
 * ============================================================
 * This module generates personalized outreach messages for
 * each qualified lead.
 *
 * Strategy:
 *   - Uses seller's store name, platform, and performance data
 *     to craft a highly personalized cold outreach message.
 *   - Simulates OpenAI GPT integration (falls back gracefully
 *     if no API key is configured).
 *   - Each message is unique, referencing real metrics from
 *     the seller's profile.
 * ============================================================
 */

const dotenv = require('dotenv');
dotenv.config();

// ----- OpenAI Integration (Optional) -----
// If OPENAI_API_KEY is set in .env, uses GPT for real AI messages.
// Otherwise, falls back to the template-based generator below.
let openaiClient = null;
try {
  const OpenAI = require('openai');
  if (process.env.OPENAI_API_KEY) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
} catch {
  // OpenAI package not available, will use template fallback
}

// --------------------------------------------------------
// TEMPLATE-BASED MESSAGE GENERATOR (Default / No API key)
// --------------------------------------------------------

/**
 * Returns a performance descriptor string based on seller metrics.
 * @param {Object} seller
 * @returns {string}
 */
function getPerformanceInsight(seller) {
  const insights = [];

  if (seller.rating > 4.8) {
    insights.push(`your outstanding ${seller.rating}★ rating`);
  } else if (seller.rating > 4.5) {
    insights.push(`your impressive ${seller.rating}★ rating`);
  }

  if (seller.followers > 40000) {
    insights.push(`your community of ${seller.followers.toLocaleString()} loyal followers`);
  } else if (seller.followers > 10000) {
    insights.push(`your growing base of ${seller.followers.toLocaleString()} followers`);
  }

  if (seller.monthlySales > 10000) {
    insights.push(`your remarkable monthly sales volume of ₱${seller.monthlySales.toLocaleString()}`);
  } else if (seller.monthlySales > 5000) {
    insights.push(`your solid monthly revenue of ₱${seller.monthlySales.toLocaleString()}`);
  }

  if (insights.length === 0) return 'your store\'s performance';
  if (insights.length === 1) return insights[0];
  if (insights.length === 2) return `${insights[0]} and ${insights[1]}`;
  return `${insights[0]}, ${insights[1]}, and ${insights[2]}`;
}

/**
 * Generates a personalized outreach message using template logic.
 * @param {Object} seller - Scored and segmented seller object
 * @returns {string} - Personalized outreach message
 */
function generateTemplateMessage(seller) {
  const performanceInsight = getPerformanceInsight(seller);
  const platformTips = {
    Shopee: 'Shopee algorithm optimization, flash sale strategies, and keyword-driven SEO',
    TikTok: 'TikTok LIVE selling strategies, viral content hooks, and affiliate partnerships',
  };
  const tip = platformTips[seller.platform] || 'advanced store management strategies';

  return `Hi ${seller.storeName}! 👋

I came across your store on ${seller.platform} and was genuinely impressed by ${performanceInsight}.

Your ${seller.category} in the ${seller.category} space is clear — and I believe there's even more growth potential waiting to be unlocked.

I specialize in helping ${seller.platform} sellers scale their revenue through ${tip}. My clients typically see a 30–50% increase in monthly sales within the first 90 days.

With your store's current foundation (${seller.productCount} products, ₱${seller.monthlySales.toLocaleString()}/month in sales), I'm confident we can take things to the next level together.

Would you be open to a quick 10-minute chat this week? I'd love to share 2–3 specific strategies tailored to your store — completely free of charge.

Looking forward to hearing from you!

Best,
[Your Name]
Shopee & TikTok Growth Consultant
📱 [Your Contact Number]
🌐 [Your Website]`;
}

// --------------------------------------------------------
// OPENAI-POWERED MESSAGE GENERATOR (When API key is set)
// --------------------------------------------------------

/**
 * Generates a personalized outreach message via OpenAI GPT.
 * @param {Object} seller
 * @returns {Promise<string>}
 */
async function generateOpenAIMessage(seller) {
  const prompt = `You are a professional sales consultant who helps Shopee and TikTok sellers grow their revenue.
  
Generate a short professional outreach message for a ${seller.platform} store owner offering store growth consulting services.

Store Name: ${seller.storeName}
Platform: ${seller.platform}
Rating: ${seller.rating}★
Followers: ${seller.followers.toLocaleString()}
Monthly Sales: ₱${seller.monthlySales.toLocaleString()}
Product Count: ${seller.productCount}

Requirements:
- Professional yet friendly tone
- Include specific recognition of their success based on metrics
- Offer a clear value proposition for growth consulting
- Include a call to action for a 10-minute call
- Keep it concise and under 150 words
`;

  const response = await openaiClient.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.8,
    max_tokens: 400,
  });

  return response.choices[0].message.content.trim();
}

// --------------------------------------------------------
// MAIN EXPORT: Generate Messages for All Leads
// --------------------------------------------------------

/**
 * Generates outreach messages for an array of sellers.
 * Automatically uses OpenAI if API key is configured,
 * otherwise falls back to the template generator.
 *
 * @param {Array} sellers - Array of scored + segmented seller objects
 * @param {Object} options - Options: { qualifiedOnly: boolean }
 * @returns {Promise<Array>} - Sellers enriched with `generatedMessage` and `contactStatus`
 */
async function generateMessages(sellers, options = { qualifiedOnly: true }) {
  const targets = options.qualifiedOnly
    ? sellers.filter((s) => s.category === 'Qualified Lead')
    : sellers;

  const useOpenAI = openaiClient !== null;
  const source = useOpenAI ? 'OpenAI GPT' : 'Template Engine';

  console.log(`\n  📝 Message Generator: Using ${source}`);
  console.log(`  🎯 Generating messages for ${targets.length} seller(s)...\n`);

  const results = [];

  for (const seller of targets) {
    let message;

    if (useOpenAI) {
      try {
        message = await generateOpenAIMessage(seller);
      } catch (err) {
        console.warn(`  ⚠️  OpenAI failed for ${seller.storeName}, falling back to template.`);
        message = generateTemplateMessage(seller);
      }
    } else {
      message = generateTemplateMessage(seller);
    }

    results.push({
      ...seller,
      generatedMessage: message,
      contactStatus: 'Pending',
      messageGeneratedAt: new Date().toISOString(),
      messageSource: source,
    });
  }

  return results;
}

module.exports = { generateMessages, generateTemplateMessage };

/**
 * ============================================================
 * LEAD SCORER — AI Lead Qualification Engine
 * ============================================================
 * This module is responsible for calculating a lead score (0–100)
 * for each marketplace seller based on key performance indicators:
 *   - Rating:       > 4.5   → +30 points
 *   - Followers:    > 10000 → +25 points
 *   - Monthly Sales: > 5000  → +30 points
 *   - Product Count: > 50    → +15 points
 *
 * Total max score: 100
 * ============================================================
 */

/**
 * Calculates the lead score for a given seller.
 * @param {Object} seller - The seller object from sellers.json
 * @returns {Object} - Seller object enriched with a `score` field
 */
function scoreLead(seller) {
  let score = 0;
  const breakdown = [];

  // --- Criterion 1: Star Rating ---
  // High-rated stores indicate customer trust and product quality
  if (seller.rating > 4.5) {
    score += 30;
    breakdown.push({ criterion: 'Rating > 4.5', points: 30 });
  }

  // --- Criterion 2: Follower Count ---
  // More followers = larger existing audience = higher growth potential
  if (seller.followers > 10000) {
    score += 25;
    breakdown.push({ criterion: 'Followers > 10,000', points: 25 });
  }

  // --- Criterion 3: Monthly Sales Volume ---
  // Active revenue = the seller is already profitable and can invest in growth
  if (seller.monthlySales > 5000) {
    score += 30;
    breakdown.push({ criterion: 'Monthly Sales > 5,000', points: 30 });
  }

  // --- Criterion 4: Product Count ---
  // More products = broader catalog = more opportunity for upselling services
  if (seller.productCount > 50) {
    score += 15;
    breakdown.push({ criterion: 'Product Count > 50', points: 15 });
  }

  return {
    ...seller,
    score,
    scoreBreakdown: breakdown,
  };
}

/**
 * Scores an array of sellers.
 * @param {Array} sellers - Array of seller objects
 * @returns {Array} - Array of sellers enriched with lead scores
 */
function scoreAllLeads(sellers) {
  return sellers
    .map(scoreLead)
    .sort((a, b) => b.score - a.score); // Sort by highest score first
}

module.exports = { scoreLead, scoreAllLeads };

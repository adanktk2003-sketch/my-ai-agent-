/**
 * ============================================================
 * LEAD SEGMENTER — AI Lead Segmentation Module
 * ============================================================
 * This module categorizes scored sellers into three tiers:
 *
 *   score > 70   → "Qualified Lead"   (High-priority outreach)
 *   score 50–70  → "Potential Lead"   (Medium-priority nurture)
 *   score < 50   → "Low Value Lead"   (Low-priority / skip)
 *
 * Segmentation allows the outreach agent to focus resources
 * on the highest-value prospects first.
 * ============================================================
 */

// Segment definitions with score thresholds and priority levels
const SEGMENTS = {
  QUALIFIED: {
    label: 'Qualified Lead',
    minScore: 71,
    priority: 'HIGH',
    action: 'Immediate outreach',
    emoji: '🟢',
  },
  POTENTIAL: {
    label: 'Potential Lead',
    minScore: 50,
    priority: 'MEDIUM',
    action: 'Nurture & follow-up',
    emoji: '🟡',
  },
  LOW_VALUE: {
    label: 'Low Value Lead',
    minScore: 0,
    priority: 'LOW',
    action: 'Archive or skip',
    emoji: '🔴',
  },
};

/**
 * Determines the segment for a single scored seller.
 * @param {Object} scoredSeller - Seller object with a `score` field
 * @returns {Object} - Seller enriched with `category`, `priority`, and `action`
 */
function segmentLead(scoredSeller) {
  let segment;

  if (scoredSeller.score > 70) {
    segment = SEGMENTS.QUALIFIED;
  } else if (scoredSeller.score >= 50) {
    segment = SEGMENTS.POTENTIAL;
  } else {
    segment = SEGMENTS.LOW_VALUE;
  }

  return {
    ...scoredSeller,
    category: segment.label,
    priority: segment.priority,
    recommendedAction: segment.action,
    segmentEmoji: segment.emoji,
  };
}

/**
 * Segments all scored sellers.
 * @param {Array} scoredSellers - Array of sellers with scores
 * @returns {Object} - Object with keys: qualifiedLeads, potentialLeads, lowValueLeads, all
 */
function segmentAllLeads(scoredSellers) {
  const segmented = scoredSellers.map(segmentLead);

  return {
    all: segmented,
    qualifiedLeads: segmented.filter((s) => s.category === 'Qualified Lead'),
    potentialLeads: segmented.filter((s) => s.category === 'Potential Lead'),
    lowValueLeads: segmented.filter((s) => s.category === 'Low Value Lead'),
  };
}

module.exports = { segmentLead, segmentAllLeads, SEGMENTS };

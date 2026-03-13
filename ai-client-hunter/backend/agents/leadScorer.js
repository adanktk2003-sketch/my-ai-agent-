function calculateScore(lead) {
  let score = 0;
  
  // Rules defined in spec
  if (lead.rating > 4.5) score += 30;
  if (lead.followers > 10000) score += 25;
  if (lead.monthlySales > 5000) score += 30;
  if (lead.productCount > 50) score += 15;
  
  return Math.min(score, 100);
}

module.exports = { calculateScore };

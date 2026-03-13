function segmentLead(score) {
  if (score > 70) return 'Qualified Lead';
  if (score >= 50 && score <= 70) return 'Potential Lead';
  return 'Low Value Lead';
}

module.exports = { segmentLead };

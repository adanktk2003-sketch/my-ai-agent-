function determineOutreachAction(score) {
  if (score > 80) return 'Automatic';
  if (score >= 60 && score <= 80) return 'Review';
  return 'Ignore';
}

module.exports = { determineOutreachAction };

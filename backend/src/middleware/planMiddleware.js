const proOnly = (req, res, next) => {
  if (req.user && req.user.subscriptionPlan === 'pro') {
    next();
  } else {
    res.status(403);
    throw new Error('Access denied. This feature is only available for Pro users.');
  }
};

module.exports = { proOnly };

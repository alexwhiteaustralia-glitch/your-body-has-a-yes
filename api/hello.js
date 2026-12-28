// The "Email Alex" button on the feedback page asks here for the address when it is tapped.
// The address lives in the CONTACT_EMAIL setting on Vercel, so it is never in this repo or on the page.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || req.headers['x-ybhay'] !== 'tap') return res.status(404).end();
  const to = process.env.CONTACT_EMAIL;
  if (!to) return res.status(503).end();
  res.status(200).json({ to });
};


const express = require('express');
const cors = require('cors');
const verificationRoutes = require('./routes/verificationRoutes');
const releaseRoutes = require('./routes/releaseRoutes');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/releases', releaseRoutes);
app.use('/api/verifications', verificationRoutes);
// Health check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ReleaseGuard backend is running!',
  });
});

module.exports = app;

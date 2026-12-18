
const express = require('express');
const router = express.Router();

const Release = require('../models/Release');
const VerificationResult = require('../models/VerificationResult');
// Register a new release
router.post('/', async (req, res) => {
  try {
    const {
      applicationName,
      version,
      environment,
      healthCheckUrl,
      expectedStatus,
      commitId,
      releaseNotes,
    } = req.body;

    // Validate required fields
    if (
      !applicationName ||
      !version ||
      !environment ||
      !healthCheckUrl
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields.',
      });
    }

    // Validate health-check URL format
    let parsedUrl;

    try {
      parsedUrl = new URL(healthCheckUrl);
    } catch {
      return res.status(400).json({
        success: false,
        message: 'Invalid health-check URL.',
      });
    }

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        success: false,
        message: 'Only HTTP and HTTPS URLs are allowed.',
      });
    }

    const release = await Release.create({
      applicationName,
      version,
      environment,
      healthCheckUrl,
      expectedStatus: expectedStatus ?? 200,
      commitId,
      releaseNotes,
    });

    res.status(201).json({
      success: true,
      message: 'Release registered successfully!',
      data: release,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get the most recently verified successful release
router.get('/last-successful', async (req, res) => {
  try {
    const result = await VerificationResult.findOne({
      outcome: 'SUCCESS',
    })
      .populate('release')
      .sort({ verifiedAt: -1 });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'No successful release found yet.',
      });
    }

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve last successful release.',
      error: error.message,
    });
  }
});

// Get all releases
router.get('/', async (req, res) => {
  try {
    const releases = await Release.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: releases.length,
      data: releases,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// Get one release by ID
router.get('/:id', async (req, res) => {
  try {
    const release = await Release.findById(req.params.id);

    if (!release) {
      return res.status(404).json({
        success: false,
        message: 'Release not found.',
      });
    }

    res.status(200).json({
      success: true,
      data: release,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid release ID.',
    });
  }
});

module.exports = router;

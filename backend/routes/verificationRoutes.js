
const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns').promises;
const net = require('net');
const ipaddr = require('ipaddr.js');

const router = express.Router();

const Release = require('../models/Release');
const VerificationResult = require('../models/VerificationResult');

// Check that a hostname resolves only to public IP addresses
async function isPublicHost(hostname) {
  const host = hostname.toLowerCase();

  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return false;
  }

  // Check literal IP addresses
  if (net.isIP(host)) {
    return ipaddr.parse(host).range() === 'unicast';
  }

  try {
    const addresses = await dns.lookup(host, { all: true });

    return (
      addresses.length > 0 &&
      addresses.every(({ address }) =>
        ipaddr.parse(address).range() === 'unicast'
      )
    );
  } catch {
    return false;
  }
}

// Verify a registered release
router.post('/:id/verify', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid release ID.',
      });
    }

    const release = await Release.findById(id);

    if (!release) {
      return res.status(404).json({
        success: false,
        message: 'Release not found.',
      });
    }

    const target = new URL(release.healthCheckUrl);

    if (
      !['http:', 'https:'].includes(target.protocol) ||
      target.username ||
      target.password ||
      !(await isPublicHost(target.hostname))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Health-check URL is not allowed.',
      });
    }

    const startTime = Date.now();

    let actualStatus = null;
    let responseTime = null;
    let outcome = 'FAILED';
    let errorMessage = '';

    try {
      const response = await fetch(target, {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(5000),
      });

      actualStatus = response.status;
      responseTime = Date.now() - startTime;

      // Do not follow redirects to another URL.
      await response.body?.cancel();

      outcome =
        actualStatus === release.expectedStatus
          ? 'SUCCESS'
          : 'FAILED';

      if (outcome === 'FAILED') {
        errorMessage = `Expected ${release.expectedStatus}, received ${actualStatus}`;
      }
    } catch (error) {
      responseTime = Date.now() - startTime;
      errorMessage =
        error.name === 'TimeoutError'
          ? 'Health-check request timed out.'
          : error.message;
    }

    const result = await VerificationResult.create({
      release: release._id,
      expectedStatus: release.expectedStatus,
      actualStatus,
      responseTime,
      outcome,
      errorMessage,
    });

    res.status(200).json({
      success: true,
      message: 'Verification completed.',
      data: result,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get verification history for a release
router.get('/:releaseId', async (req, res) => {
  try {
    const { releaseId } = req.params;

    // Validate the release ID
    if (!mongoose.isValidObjectId(releaseId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid release ID.',
      });
    }

    // Check whether the release exists
    const release = await Release.findById(releaseId);

    if (!release) {
      return res.status(404).json({
        success: false,
        message: 'Release not found.',
      });
    }

    // Fetch all verification attempts, newest first
    const history = await VerificationResult.find({
      release: releaseId,
    }).sort({ verifiedAt: -1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve verification history.',
      error: error.message,
    });
  }
});

// Dashboard summary
router.get('/dashboard/summary', async (req, res) => {
  try {
    const totalReleases = await Release.countDocuments();

    const successfulVerifications =
      await VerificationResult.countDocuments({ outcome: 'SUCCESS' });

    const failedVerifications =
      await VerificationResult.countDocuments({ outcome: 'FAILED' });

    const recentActivity = await VerificationResult.find()
      .populate('release', 'applicationName version environment')
      .sort({ verifiedAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      data: {
        totalReleases,
        successfulVerifications,
        failedVerifications,
        recentActivity,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard summary.',
      error: error.message,
    });
  }
});

module.exports = router;

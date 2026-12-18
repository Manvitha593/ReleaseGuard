
const mongoose = require('mongoose');

const releaseSchema = new mongoose.Schema(
  {
    applicationName: {
      type: String,
      required: true,
      trim: true,
    },
    version: {
      type: String,
      required: true,
      trim: true,
    },
    environment: {
      type: String,
      required: true,
      enum: ['Development', 'Testing','Staging', 'Production'],
    },
    healthCheckUrl: {
      type: String,
      required: true,
      trim: true,
    },
    expectedStatus: {
      type: Number,
      default: 200,
    },
    commitId: {
      type: String,
      default: '',
    },
    releaseNotes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Release', releaseSchema);

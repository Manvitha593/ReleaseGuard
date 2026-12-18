
const mongoose = require('mongoose');

const verificationResultSchema = new mongoose.Schema(
  {
    release: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Release',
      required: true,
    },
    expectedStatus: {
      type: Number,
      required: true,
    },
    actualStatus: {
      type: Number,
      default: null,
    },
    responseTime: {
      type: Number,
      default: null,
    },
    outcome: {
      type: String,
      enum: ['SUCCESS', 'FAILED'],
      required: true,
    },
    verifiedAt: {
      type: Date,
      default: Date.now,
    },
    errorMessage: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  'VerificationResult',
  verificationResultSchema
);

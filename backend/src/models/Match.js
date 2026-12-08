import mongoose from 'mongoose'

const matchSchema = new mongoose.Schema(
  {
    lostItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ItemReport',
      required: true,
      index: true,
    },
    foundItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ItemReport',
      required: true,
      index: true,
    },
    matchingAttributes: [{ type: String }],
    conflictingAttributes: [{ type: String }],
    missingInformation: [{ type: String }],
    confidence: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },
    confidenceCategory: {
      type: String,
      enum: ['HIGH_POTENTIAL_MATCH', 'POSSIBLE_MATCH', 'LOW_POTENTIAL_MATCH'],
      required: true,
    },
    explanation: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'claimed', 'under_review', 'resolved', 'dismissed'],
      default: 'pending',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  },
)

matchSchema.index({ lostItemId: 1, foundItemId: 1 }, { unique: true })

const Match = mongoose.model('Match', matchSchema)

export default Match


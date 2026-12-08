import mongoose from 'mongoose'

const imageAnalysisSchema = new mongoose.Schema(
  {
    category: { type: String, default: null },
    brand: { type: String, default: null },
    model: { type: String, default: null },
    color: { type: String, default: null },
    condition: { type: String, default: null },
    visibleScratchesAndDamage: [{ type: String }],
    distinctiveFeatures: [{ type: String }],
    accessories: [{ type: String }],
    additionalVisualCharacteristics: [{ type: String }],
    analyzedAt: { type: Date, default: null },
  },
  { _id: false },
)

const itemReportSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['lost', 'found'],
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    brand: {
      type: String,
      trim: true,
      default: '',
    },
    model: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      enum: [
        'Phones',
        'Laptops',
        'Wallets',
        'Bags',
        'Watches',
        'Accessories',
        'Keys & IDs',
        'Electronics',
        'Other',
      ],
      required: true,
      index: true,
    },
    color: {
      type: String,
      trim: true,
      default: '',
    },
    condition: {
      type: String,
      trim: true,
      default: '',
    },
    distinguishingMarks: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    reportedAt: {
      type: Date,
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    imageAnalysis: {
      type: imageAnalysisSchema,
      default: null,
    },
    status: {
      type: String,
      enum: ['open', 'matching', 'matched', 'recovered'],
      default: 'open',
    },
    isDemo: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

const ItemReport = mongoose.model('ItemReport', itemReportSchema)

export default ItemReport

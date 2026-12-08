import mongoose from 'mongoose'

/**
 * Sensitive identifying details kept separate from public ItemReport documents.
 * Accessible only to the report owner and server-side verification logic.
 */
const privateItemDetailSchema = new mongoose.Schema(
  {
    reportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ItemReport',
      required: true,
      unique: true,
      index: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    hiddenMarks: {
      type: String,
      trim: true,
      default: '',
    },
    purchaseLocation: {
      type: String,
      trim: true,
      default: '',
    },
    purchaseApproximateDate: {
      type: String,
      trim: true,
      default: '',
    },
    privateContents: {
      type: String,
      trim: true,
      default: '',
    },
    uniqueCharacteristics: {
      type: String,
      trim: true,
      default: '',
    },
    aiExtractedPrivateClues: [{ type: String }],
    finderNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  },
)

const PrivateItemDetail = mongoose.model(
  'PrivateItemDetail',
  privateItemDetailSchema,
)

export default PrivateItemDetail


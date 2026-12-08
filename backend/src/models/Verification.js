import mongoose from 'mongoose'

export const VERIFICATION_STATUSES = [
  'NOT_STARTED',
  'IN_PROGRESS',
  'ADDITIONAL_INFORMATION_REQUIRED',
  'POTENTIAL_OWNER_MATCH',
  'MANUAL_REVIEW_REQUIRED',
  'REJECTED',
  'VERIFIED_BY_HUMAN',
]

const questionSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true },
    questionText: { type: String, required: true },
    targetAttribute: { type: String, default: 'general' },
    askedAt: { type: Date, default: Date.now },
  },
  { _id: false },
)

const answerSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true },
    answerText: { type: String, required: true },
    answeredAt: { type: Date, default: Date.now },
    assessmentNote: { type: String, default: '' },
  },
  { _id: false },
)

const verificationSchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Match',
      required: true,
      index: true,
    },
    claimantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    finderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      default: null,
    },
    questions: [questionSchema],
    answers: [answerSchema],
    verificationStatus: {
      type: String,
      enum: VERIFICATION_STATUSES,
      default: 'NOT_STARTED',
    },
    aiConfidenceNote: {
      type: String,
      default: '',
    },
    evidenceReferences: [{ type: String }],
    reviewNotes: {
      type: String,
      default: '',
    },
    humanReviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
)

verificationSchema.index({ matchId: 1, claimantId: 1 }, { unique: true })

const Verification = mongoose.model('Verification', verificationSchema)

export default Verification


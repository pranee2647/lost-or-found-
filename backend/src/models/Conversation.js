import mongoose from 'mongoose'

const participantSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    role: {
      type: String,
      enum: ['claimant', 'finder', 'assistant_user'],
      required: true,
    },
  },
  { _id: false },
)

const conversationSchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Match',
      default: null,
      index: true,
    },
    participants: {
      type: [participantSchema],
      required: true,
    },
    conversationType: {
      type: String,
      enum: ['AI_VERIFICATION', 'FINDER_CLAIMANT', 'RECOVERY_ASSISTANT'],
      required: true,
      index: true,
    },
    contactSharingConsent: {
      finderConsented: { type: Boolean, default: false },
      claimantConsented: { type: Boolean, default: false },
    },
    unreadCounts: {
      type: Map,
      of: Number,
      default: {},
    },
    lastMessagePreview: {
      type: String,
      default: '',
    },
    lastMessageAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

const Conversation = mongoose.model('Conversation', conversationSchema)

export default Conversation


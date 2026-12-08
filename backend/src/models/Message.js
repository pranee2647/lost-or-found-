import mongoose from 'mongoose'

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
      index: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    senderType: {
      type: String,
      enum: ['USER', 'AI', 'SYSTEM'],
      default: 'USER',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 4000,
    },
    messageType: {
      type: String,
      enum: [
        'TEXT',
        'AI_QUESTION',
        'CLAIMANT_ANSWER',
        'AI_ANALYSIS',
        'ASSISTANT_HELP',
        'SYSTEM_NOTICE',
      ],
      default: 'TEXT',
    },
    readBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    readStatus: {
      type: String,
      enum: ['sent', 'delivered', 'read'],
      default: 'sent',
    },
  },
  {
    timestamps: true,
  },
)

const Message = mongoose.model('Message', messageSchema)

export default Message


import mongoose from 'mongoose';

const suggestedProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  unitPrice: {
    type: Number,
    required: true,
    min: 0
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  sustainabilityBenefit: {
    type: String,
    required: true
  }
}, { _id: false });

const proposalLogSchema = new mongoose.Schema({
  clientName: {
    type: String,
    required: true,
    trim: true
  },
  budgetLimit: {
    type: Number,
    required: true,
    min: 0
  },
  targetAudience: {
    type: String,
    required: true,
    trim: true
  },
  response: {
    suggestedProducts: [suggestedProductSchema],
    totalCost: {
      type: Number,
      required: true,
      min: 0
    },
    impactSummary: {
      type: String,
      required: true
    },
    proposalDate: {
      type: String,
      required: true
    },
    validUntil: {
      type: String,
      required: true
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for better query performance
proposalLogSchema.index({ createdAt: -1 });
proposalLogSchema.index({ clientName: 'text' });

const ProposalLog = mongoose.model('ProposalLog', proposalLogSchema);

export default ProposalLog;


import { generateB2BProposal } from '../services/aiService.js';
import ProposalLog from '../models/ProposalLog.js';

/**
 * Generate AI-powered B2B proposal
 * @route POST /api/generate-proposal
 */
export const generateProposal = async (req, res) => {
  try {
    const { clientName, budgetLimit, targetAudience } = req.body;

    // Validate input
    if (!clientName || !budgetLimit || !targetAudience) {
      return res.status(400).json({
        success: false,
        error: 'Client name, budget limit, and target audience are required'
      });
    }

    if (typeof budgetLimit !== 'number' || budgetLimit <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Budget limit must be a positive number'
      });
    }

    if (clientName.length < 2 || targetAudience.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Client name and target audience must be at least 2 characters'
      });
    }

    // Call AI service to generate proposal
    const aiResult = await generateB2BProposal(clientName, budgetLimit, targetAudience);

    if (!aiResult.success) {
      return res.status(500).json({
        success: false,
        error: aiResult.error || 'Failed to generate proposal'
      });
    }

    // Save to MongoDB for logging
    const logEntry = new ProposalLog({
      clientName,
      budgetLimit,
      targetAudience,
      response: aiResult.data
    });

    await logEntry.save();

    // Return successful response
    res.status(201).json({
      success: true,
      data: aiResult.data,
      message: 'Proposal generated successfully'
    });

  } catch (error) {
    console.error('Error in generateProposal controller:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Get all proposal logs
 * @route GET /api/proposal-logs
 */
export const getProposalLogs = async (req, res) => {
  try {
    const logs = await ProposalLog.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select('-__v');

    res.status(200).json({
      success: true,
      data: logs,
      count: logs.length
    });
  } catch (error) {
    console.error('Error fetching proposal logs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch proposal logs'
    });
  }
};

export default {
  generateProposal,
  getProposalLogs
};


import express from 'express';
import { generateProposal, getProposalLogs } from '../controllers/proposalController.js';

const router = express.Router();

// POST /api/generate-proposal - Generate B2B proposal
router.post('/generate-proposal', generateProposal);

// GET /api/proposal-logs - Get all proposal logs
router.get('/proposal-logs', getProposalLogs);

export default router;


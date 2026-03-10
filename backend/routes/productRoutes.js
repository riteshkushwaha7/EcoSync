import express from 'express';
import { generateTags, getProductLogs } from '../controllers/productController.js';

const router = express.Router();

// POST /api/generate-tags - Generate AI category and tags
router.post('/generate-tags', generateTags);

// GET /api/product-logs - Get all product generation logs
router.get('/product-logs', getProductLogs);

export default router;


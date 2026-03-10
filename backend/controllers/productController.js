import { generateProductTags } from '../services/aiService.js';
import ProductGeneration from '../models/ProductGeneration.js';

/**
 * Generate AI-powered category and tags for a product
 * @route POST /api/generate-tags
 */
export const generateTags = async (req, res) => {
  try {
    const { productName, description } = req.body;

    // Validate input
    if (!productName || !description) {
      return res.status(400).json({
        success: false,
        error: 'Product name and description are required'
      });
    }

    if (productName.length < 2 || description.length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Product name must be at least 2 characters and description at least 10 characters'
      });
    }

    // Call AI service to generate tags
    const aiResult = await generateProductTags(productName, description);

    if (!aiResult.success) {
      return res.status(500).json({
        success: false,
        error: aiResult.error || 'Failed to generate tags'
      });
    }

    // Save to MongoDB for logging
    const logEntry = new ProductGeneration({
      productName,
      description,
      response: aiResult.data
    });

    await logEntry.save();

    // Return successful response
    res.status(201).json({
      success: true,
      data: aiResult.data,
      message: 'Tags generated successfully'
    });

  } catch (error) {
    console.error('Error in generateTags controller:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Get all product generation logs
 * @route GET /api/product-logs
 */
export const getProductLogs = async (req, res) => {
  try {
    const logs = await ProductGeneration.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select('-__v');

    res.status(200).json({
      success: true,
      data: logs,
      count: logs.length
    });
  } catch (error) {
    console.error('Error fetching product logs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch product logs'
    });
  }
};

export default {
  generateTags,
  getProductLogs
};


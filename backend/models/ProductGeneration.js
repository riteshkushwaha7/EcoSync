import mongoose from 'mongoose';

const productGenerationSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  response: {
    primaryCategory: {
      type: String,
      required: true
    },
    subCategory: {
      type: String,
      required: true
    },
    seoTags: [{
      type: String
    }],
    sustainabilityFilters: [{
      type: String
    }]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for better query performance
productGenerationSchema.index({ createdAt: -1 });
productGenerationSchema.index({ productName: 'text' });

const ProductGeneration = mongoose.model('ProductGeneration', productGenerationSchema);

export default ProductGeneration;


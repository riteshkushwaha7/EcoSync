import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Get the model - using Gemini 2.5 Flash for fast, cheap responses
// Available models: gemini-2.0-flash, gemini-2.5-flash-preview, gemini-1.5-flash
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

/**
 * Generate category and tags for a product using Gemini API
 * @param {string} productName - Name of the product
 * @param {string} description - Product description
 * @returns {Object} - Structured JSON with primaryCategory, subCategory, seoTags, sustainabilityFilters
 */
export async function generateProductTags(productName, description) {
  const prompt = `
You are an AI sustainable commerce expert. Analyze the following product and provide structured JSON output.

Product Name: ${productName}
Description: ${description}

Based on the product information above, generate a JSON object with exactly this structure:
{
  "primaryCategory": "string - the main category (e.g., Home & Living, Fashion, Food & Beverage, Health & Beauty, Office & Supplies)",
  "subCategory": "string - a specific sub-category within the main category",
  "seoTags": ["array", "of", "5-10", "relevant", "SEO-friendly", "keywords", "related", "to", "the", "product"],
  "sustainabilityFilters": ["array", "of", "relevant", "sustainability", "badges", "like", "plastic-free", "vegan", "organic", "cruelty-free", "fair-trade", "biodegradable", "recyclable", "zero-waste", "carbon-neutral", "locally-sourced"]
}

IMPORTANT:
- Return ONLY valid JSON, no additional text
- seoTags should be 5-10 relevant keywords
- sustainabilityFilters should be 2-6 relevant badges based on the product
- Be specific and relevant to the product description
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    
    // Parse the JSON response, handling potential markdown code blocks
    let cleanedResponse = response.trim();
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.slice(7);
    } else if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.slice(3);
    }
    if (cleanedResponse.endsWith('```')) {
      cleanedResponse = cleanedResponse.slice(0, -3);
    }
    
    const parsedResponse = JSON.parse(cleanedResponse.trim());
    
    return {
      success: true,
      data: parsedResponse
    };
  } catch (error) {
    console.error('Error generating product tags:', error);
    throw new Error('Failed to generate product tags. Please try again.');
  }
}

/**
 * Generate B2B proposal for sustainable products
 * @param {string} clientName - Name of the client
 * @param {number} budgetLimit - Maximum budget in dollars
 * @param {string} targetAudience - Target industry/audience
 * @returns {Object} - Structured JSON with suggestedProducts, totalCost, impactSummary
 */
export async function generateB2BProposal(clientName, budgetLimit, targetAudience) {
  const prompt = `
You are an expert B2B sustainable products consultant. Create a professional proposal for a client.

Client Details:
- Client Name: ${clientName}
- Budget Limit: $${budgetLimit}
- Target Audience/Industry: ${targetAudience}

Generate a JSON object with exactly this structure:
{
  "suggestedProducts": [
    {
      "name": "string - product name",
      "quantity": number,
      "unitPrice": number,
      "totalPrice": number,
      "sustainabilityBenefit": "string - brief benefit"
    }
  ],
  "totalCost": number - MUST NOT exceed ${budgetLimit},
  "impactSummary": "string - A professional 2-3 sentence summary of the environmental and business impact",
  "proposalDate": "string - current date in YYYY-MM-DD format",
  "validUntil": "string - date 30 days from now in YYYY-MM-DD format"
}

IMPORTANT:
- Return ONLY valid JSON, no additional text
- The totalCost MUST be less than or equal to ${budgetLimit}
- Suggest 3-6 products that fit the budget
- Products should be relevant to the target audience/industry
- Each product should have a sustainability angle
- Pricing should be realistic for B2B wholesale
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    
    // Parse the JSON response, handling potential markdown code blocks
    let cleanedResponse = response.trim();
    if (cleanedResponse.startsWith('```json')) {
      cleanedResponse = cleanedResponse.slice(7);
    } else if (cleanedResponse.startsWith('```')) {
      cleanedResponse = cleanedResponse.slice(3);
    }
    if (cleanedResponse.endsWith('```')) {
      cleanedResponse = cleanedResponse.slice(0, -3);
    }
    
    const parsedResponse = JSON.parse(cleanedResponse.trim());
    
    // Business logic: Ensure total cost respects budget
    if (parsedResponse.totalCost > budgetLimit) {
      parsedResponse.totalCost = budgetLimit;
      // Adjust product quantities to fit budget
      let runningTotal = 0;
      parsedResponse.suggestedProducts = parsedResponse.suggestedProducts.map(product => {
        if (runningTotal < budgetLimit) {
          const remaining = budgetLimit - runningTotal;
          if (product.totalPrice <= remaining) {
            runningTotal += product.totalPrice;
            return product;
          } else {
            // Adjust quantity to fit remaining budget
            const adjustedQty = Math.floor(remaining / product.unitPrice);
            if (adjustedQty > 0) {
              product.quantity = adjustedQty;
              product.totalPrice = adjustedQty * product.unitPrice;
              runningTotal += product.totalPrice;
            }
          }
        }
        return { ...product, quantity: 0, totalPrice: 0 };
      }).filter(p => p.quantity > 0);
      parsedResponse.totalCost = runningTotal;
    }
    
    return {
      success: true,
      data: parsedResponse
    };
  } catch (error) {
    console.error('Error generating B2B proposal:', error);
    throw new Error('Failed to generate B2B proposal. Please try again.');
  }
}

export default {
  generateProductTags,
  generateB2BProposal
};


import React, { useState } from 'react';
import { 
  Leaf, 
  Tags, 
  FileText, 
  Settings, 
  ChevronRight, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  TrendingUp,
  Package,
  DollarSign,
  Users,
  ArrowRight,
  Copy,
  Check
} from 'lucide-react';

// API Base URL
const API_BASE = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api';

// ==================== SKELETON COMPONENTS ====================
const SkeletonLoader = ({ className }) => (
  <div className={`skeleton rounded-lg ${className}`} />
);

const FormSkeleton = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <SkeletonLoader className="h-4 w-24" />
      <SkeletonLoader className="h-12 w-full" />
    </div>
    <div className="space-y-2">
      <SkeletonLoader className="h-4 w-32" />
      <SkeletonLoader className="h-32 w-full" />
    </div>
    <SkeletonLoader className="h-12 w-full" />
  </div>
);

const ResultSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="flex items-center gap-4">
      <SkeletonLoader className="h-16 w-16 rounded-full" />
      <div className="space-y-2">
        <SkeletonLoader className="h-6 w-48" />
        <SkeletonLoader className="h-4 w-32" />
      </div>
    </div>
    <div className="space-y-2">
      <SkeletonLoader className="h-4 w-20" />
      <div className="flex flex-wrap gap-2">
        {[...Array(6)].map((_, i) => (
          <SkeletonLoader key={i} className="h-8 w-20 rounded-full" />
        ))}
      </div>
    </div>
    <div className="space-y-2">
      <SkeletonLoader className="h-4 w-32" />
      <div className="flex flex-wrap gap-2">
        {[...Array(4)].map((_, i) => (
          <SkeletonLoader key={i} className="h-8 w-24 rounded-full" />
        ))}
      </div>
    </div>
  </div>
);

// ==================== MODULE 1: TAG GENERATOR ====================
const TagGenerator = () => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productName.trim() || !description.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`${API_BASE}/generate-tags`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName, description })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate tags');
      }

      setResult(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sustainabilityColors = {
    'plastic-free': 'pill-primary',
    'vegan': 'pill-success',
    'organic': 'pill-green',
    'cruelty-free': 'pill-rose',
    'fair-trade': 'pill-amber',
    'biodegradable': 'pill-blue',
    'recyclable': 'pill-purple',
    'zero-waste': 'pill-primary',
    'carbon-neutral': 'pill-success',
    'locally-sourced': 'pill-amber'
  };

  const getBadgeColor = (tag) => {
    const lowerTag = tag.toLowerCase();
    for (const [key, value] of Object.entries(sustainabilityColors)) {
      if (lowerTag.includes(key)) return value;
    }
    return 'pill-primary';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-primary-100 rounded-xl">
          <Tags className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">AI Category & Tag Generator</h2>
          <p className="text-sm text-gray-500">Generate optimized categories and SEO tags for your products</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="glass card-hover rounded-2xl p-6 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Product Name
          </label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="e.g., Bamboo Toothbrush Set"
            className="input-field"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Product Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your product, its features, materials, and benefits..."
            rows={4}
            className="input-field resize-none"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !productName.trim() || !description.trim()}
          className="btn btn-primary w-full btn-hover disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating Tags...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate Tags
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="glass rounded-xl p-4 flex items-center gap-3 bg-red-50 border-red-200">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && <ResultSkeleton />}

      {/* Result Card */}
      {result && !loading && (
        <div className="glass card-hover rounded-2xl p-6 space-y-6 animate-slide-up">
          {/* Success Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-green-700">Tags Generated Successfully</span>
            </div>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
          </div>

          {/* Category Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-primary-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Primary Category</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-gray-800">{result.primaryCategory}</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
              <span className="text-lg text-gray-600">{result.subCategory}</span>
            </div>
          </div>

          {/* SEO Tags */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">SEO Tags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.seoTags?.map((tag, index) => (
                <span
                  key={index}
                  className="pill bg-gray-100 text-gray-700 border border-gray-200 hover:border-primary-300 hover:bg-primary-50 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sustainability Filters */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-primary-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Sustainability Filters</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.sustainabilityFilters?.map((filter, index) => (
                <span
                  key={index}
                  className={`pill ${getBadgeColor(filter)}`}
                >
                  {filter}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== MODULE 2: PROPOSAL GENERATOR ====================
const ProposalGenerator = () => {
  const [formData, setFormData] = useState({
    clientName: '',
    budgetLimit: '',
    targetAudience: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.clientName.trim() || !formData.budgetLimit || !formData.targetAudience.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`${API_BASE}/generate-proposal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: formData.clientName,
          budgetLimit: parseFloat(formData.budgetLimit),
          targetAudience: formData.targetAudience
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate proposal');
      }

      setResult(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-primary-100 rounded-xl">
          <FileText className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">B2B Proposal Generator</h2>
          <p className="text-sm text-gray-500">Create professional sustainable product proposals for your clients</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="glass card-hover rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Client Name
            </label>
            <input
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              placeholder="e.g., EcoTech Solutions"
              className="input-field"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Budget Limit ($)
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                name="budgetLimit"
                value={formData.budgetLimit}
                onChange={handleChange}
                placeholder="10000"
                min="100"
                step="100"
                className="input-field pl-10"
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Target Audience / Industry
          </label>
          <select
            name="targetAudience"
            value={formData.targetAudience}
            onChange={handleChange}
            className="input-field"
            disabled={loading}
          >
            <option value="">Select an industry...</option>
            <option value="Corporate Offices">Corporate Offices</option>
            <option value="Hospitality">Hospitality</option>
            <option value="Retail">Retail</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Restaurants">Restaurants</option>
            <option value="Fitness & Wellness">Fitness & Wellness</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Events & Conferences">Events & Conferences</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading || !formData.clientName.trim() || !formData.budgetLimit || !formData.targetAudience}
          className="btn btn-primary w-full btn-hover disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating Proposal...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate Proposal
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="glass rounded-xl p-4 flex items-center gap-3 bg-red-50 border-red-200">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="glass rounded-2xl p-6 space-y-4 animate-pulse">
          <div className="flex justify-between items-center border-b border-gray-200 pb-4">
            <SkeletonLoader className="h-8 w-48" />
            <SkeletonLoader className="h-6 w-32" />
          </div>
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex justify-between">
                <SkeletonLoader className="h-6 w-64" />
                <SkeletonLoader className="h-6 w-24" />
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4">
            <SkeletonLoader className="h-8 w-32" />
          </div>
        </div>
      )}

      {/* Result - Professional Proposal */}
      {result && !loading && (
        <div className="glass card-hover rounded-2xl overflow-hidden animate-slide-up">
          {/* Proposal Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold">Sustainable Products Proposal</h3>
                <p className="text-primary-100 mt-1">Prepared for {formData.clientName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-primary-100">Proposal Date</p>
                <p className="font-semibold">{result.proposalDate}</p>
                <p className="text-sm text-primary-100 mt-2">Valid Until</p>
                <p className="font-semibold">{result.validUntil}</p>
              </div>
            </div>
          </div>

          {/* Products Table */}
          <div className="p-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary-500" />
              Suggested Products
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Product</th>
                    <th className="text-center py-3 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Qty</th>
                    <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Unit Price</th>
                    <th className="text-right py-3 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {result.suggestedProducts?.map((product, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-semibold text-gray-800">{product.name}</p>
                          <p className="text-sm text-gray-500">{product.sustainabilityBenefit}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center text-gray-600">{product.quantity}</td>
                      <td className="py-4 px-4 text-right text-gray-600">{formatCurrency(product.unitPrice)}</td>
                      <td className="py-4 px-4 text-right font-semibold text-gray-800">{formatCurrency(product.totalPrice)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cost Breakdown */}
            <div className="mt-6 flex justify-end">
              <div className="w-full max-w-sm">
                <div className="flex justify-between items-center py-3 border-t-2 border-primary-500">
                  <span className="text-lg font-bold text-gray-800">Total Estimated Cost</span>
                  <span className="text-2xl font-bold text-primary-600">{formatCurrency(result.totalCost)}</span>
                </div>
                <div className="flex justify-between items-center py-2 text-sm text-gray-500">
                  <span>Budget Limit</span>
                  <span>{formatCurrency(parseFloat(formData.budgetLimit))}</span>
                </div>
                <div className="flex justify-between items-center py-2 text-sm text-green-600">
                  <span>Under Budget</span>
                  <span>{formatCurrency(parseFloat(formData.budgetLimit) - result.totalCost)}</span>
                </div>
              </div>
            </div>

            {/* Impact Summary */}
            <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-green-50 rounded-xl border border-gray-200">
              <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-primary-500" />
                Impact Positioning Summary
              </h4>
              <p className="text-gray-600 leading-relaxed">{result.impactSummary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== MAIN APP COMPONENT ====================
function App() {
  const [activeModule, setActiveModule] = useState('tag-generator');

  return (
    <div className="min-h-screen gradient-bg">
      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 h-screen w-72 glass-dark flex flex-col z-50">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-500 rounded-xl">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Rayeva</h1>
                <p className="text-xs text-primary-300">Sustainable Commerce AI</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <button
              onClick={() => setActiveModule('tag-generator')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeModule === 'tag-generator'
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Tags className="w-5 h-5" />
              <span className="font-medium">Tag Generator</span>
              <ArrowRight className={`w-4 h-4 ml-auto transition-transform ${activeModule === 'tag-generator' ? 'rotate-90' : ''}`} />
            </button>

            <button
              onClick={() => setActiveModule('proposal-generator')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeModule === 'proposal-generator'
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileText className="w-5 h-5" />
              <span className="font-medium">Proposal Generator</span>
              <ArrowRight className={`w-4 h-4 ml-auto transition-transform ${activeModule === 'proposal-generator' ? 'rotate-90' : ''}`} />
            </button>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/10">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 text-primary-300 mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-medium">AI-Powered</span>
              </div>
              <p className="text-xs text-gray-400">
                Powered by Google Gemini API for intelligent sustainable commerce solutions.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-72 p-8">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800">
                {activeModule === 'tag-generator' ? 'Product Categorization' : 'B2B Proposals'}
              </h1>
              <p className="text-gray-500 mt-2">
                {activeModule === 'tag-generator' 
                  ? 'Use AI to automatically categorize products and generate SEO tags'
                  : 'Create professional sustainable product proposals for your B2B clients'
                }
              </p>
            </div>

            {/* Module Content */}
            {activeModule === 'tag-generator' && <TagGenerator />}
            {activeModule === 'proposal-generator' && <ProposalGenerator />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;


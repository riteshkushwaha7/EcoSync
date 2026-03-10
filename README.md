# Rayeva - Sustainable Commerce AI Platform

A production-ready B2B dashboard web application for sustainable commerce, featuring AI-powered product categorization and B2B proposal generation.

## Tech Stack

- **Frontend**: React + Vite, Tailwind CSS, Lucide React
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **AI**: Google Gemini API (gemini-1.5-flash)

## Project Structure

```
Rayeva/
├── backend/
│   ├── controllers/
│   │   ├── productController.js
│   │   └── proposalController.js
│   ├── models/
│   │   ├── ProductGeneration.js
│   │   └── ProposalLog.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── proposalRoutes.js
│   ├── services/
│   │   └── aiService.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── SPEC.md
└── README.md
```

## Features

### Module 1: AI Auto-Category & Tag Generator
- Input product name and description
- AI generates:
  - Primary category
  - Sub-category
  - 5-10 SEO tags
  - Sustainability filters (plastic-free, vegan, organic, etc.)
- Results saved to MongoDB

### Module 2: AI B2B Proposal Generator
- Input client details (name, budget, industry)
- AI generates professional proposal with:
  - Suggested sustainable products table
  - Cost breakdown respecting budget limits
  - Impact positioning summary
- Results saved to MongoDB

## Quick Start (Development)

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Google Gemini API Key

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your values:
```env
MONGODB_URI=mongodb://localhost:27017/rayeva
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Start the backend:
```bash
npm run dev
# or for production
npm start
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Start the frontend:
```bash
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Production Deployment

### Backend (Render, Railway, Heroku, etc.)

```bash
cd backend
npm run build
```

Required environment variables:
- `MONGODB_URI` - MongoDB connection string
- `GEMINI_API_KEY` - Your Google Gemini API key
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Set to "production"
- `FRONTEND_URL` - Your production frontend URL for CORS

### Frontend (Vercel, Netlify, etc.)

```bash
cd frontend
npm run build
```

This creates a `dist/` folder ready for deployment.

Required environment variables:
- `VITE_API_URL` - Your production backend URL
- `PORT` - Frontend port

## API Endpoints

### Product Tags
- `POST /api/generate-tags` - Generate category and tags
- `GET /api/product-logs` - Get all generation logs

### Proposals
- `POST /api/generate-proposal` - Generate B2B proposal
- `GET /api/proposal-logs` - Get all proposal logs

### Health Check
- `GET /api/health` - Check API status

## UI/UX Features

- Modern B2B dashboard design
- Sustainability-inspired color palette (emerald greens)
- Glassmorphism card effects
- Loading skeletons/spinners during AI generation
- Smooth hover states and transitions
- Responsive layout
- Production-ready CORS configuration

## License

MIT


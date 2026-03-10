# Rayeva - Sustainable Commerce AI Platform

## Project Overview
- **Project Name**: Rayeva
- **Type**: B2B Dashboard Web Application
- **Core Functionality**: AI-powered category/tag generation and B2B proposal creation for sustainable commerce
- **Target Users**: B2B sustainable product managers, procurement teams, sales representatives

## Tech Stack
- **Frontend**: React + Vite, Tailwind CSS, Lucide React
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **AI**: Google Gemini API (gemini-1.5-flash)

## UI/UX Specification

### Color Palette
- **Primary**: #10B981 (Emerald Green)
- **Secondary**: #059669 (Dark Emerald)
- **Accent**: #34D399 (Light Green)
- **Background**: #F8FAFC (Off-white)
- **Card Background**: rgba(255, 255, 255, 0.8) with backdrop-blur
- **Text Primary**: #1E293B (Dark Slate)
- **Text Secondary**: #64748B (Slate Gray)
- **Success**: #22C55E
- **Warning**: #F59E0B

### Typography
- **Font Family**: "Plus Jakarta Sans", sans-serif
- **Headings**: Bold, tracking-tight
- **Body**: Regular, 14-16px
- **Labels**: Medium, 12-14px, uppercase tracking

### Components
1. **Glass Cards**: White bg with 80% opacity, backdrop-blur-md, subtle border
2. **Pill Badges**: Rounded-full, colored backgrounds with white text
3. **Form Inputs**: Clean borders, focus ring in emerald
4. **Loading Skeletons**: Pulse animation, gray placeholders
5. **Hover States**: Scale 1.02, shadow increase, 200ms transition

### Layout
- Sidebar navigation (280px)
- Main content area with max-width 1400px
- Responsive: Stack on mobile, side-by-side on desktop

## Functionality Specification

### Module 1: AI Auto-Category & Tag Generator

#### Frontend Features
- Product input form (name + description textarea)
- Generate button with loading state
- Result card showing:
  - Primary Category (large text)
  - Sub-category (smaller, muted)
  - SEO Tags (pill badges, 5-10 items)
  - Sustainability Filters (badge array: plastic-free, vegan, organic, etc.)

#### Backend API
- **Endpoint**: POST /api/generate-tags
- **Request Body**: `{ productName: string, description: string }`
- **Response**: `{ primaryCategory, subCategory, seoTags[], sustainabilityFilters[] }`
- **MongoDB Collection**: ProductGenerations
- **Schema**: productName, description, response, createdAt

### Module 2: AI B2B Proposal Generator

#### Frontend Features
- Form fields:
  - Client Name (text input)
  - Budget Limit (number input with $ prefix)
  - Target Audience/Industry (select or text)
- Generate button
- Output view:
  - Professional proposal header
  - Product table (name, qty, unit price, total)
  - Cost breakdown section
  - Impact Positioning Summary text block

#### Backend API
- **Endpoint**: POST /api/generate-proposal
- **Request Body**: `{ clientName, budgetLimit, targetAudience }`
- **Response**: `{ suggestedProducts[], totalCost, impactSummary }`
- **MongoDB Collection**: ProposalLogs
- **Schema**: clientName, budgetLimit, targetAudience, response, createdAt

## Acceptance Criteria
1. Both endpoints return valid JSON within 10 seconds
2. Gemini responses are forced into structured format
3. All MongoDB operations are logged with timestamps
4. Frontend shows loading states during API calls
5. Error handling returns appropriate HTTP status codes
6. Environment variables are properly configured


# HACKIDEA - AI-Powered Idea-to-Startup Ecosystem

## Overview
Modern full-stack MVP combining Notion, GitHub, LinkedIn, and ChatGPT features for turning ideas into products.

## Tech Stack
- **Frontend**: React + Tailwind CSS + Socket.io-client
- **Backend**: Node.js + Express + MongoDB + Socket.io + OpenAI API

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (free tier)
- OpenAI API key

### Backend Setup
1. `cd server`
2. `npm install`
3. Create `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
CLOUDINARY_URL=your_cloudinary_url (optional for images)
```
4. `npm run dev`

### Frontend Setup
1. `cd client`
2. `npm install`
3. `npm run dev`

### Demo Login
- Email: demo@hackidea.com
- Password: demodemo

## Features Implemented
- Authentication (JWT)
- User profiles (LinkedIn-style)
- Idea management
- AI features (improver, pitch, HackScore)
- Real-time team chat with AI
- Analytics dashboards (Recharts)
- Auto team builder
- Battle mode
- Gamification

## API Endpoints
See server/routes/ for details.


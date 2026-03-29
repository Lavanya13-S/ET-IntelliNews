# ET-IntelliNews

A modern news aggregation platform with AI-powered briefings, multilingual support, and personalized content delivery for professionals, investors, and researchers.

## Project Structure

```
ET-IntelliNews/
├── frontend/                 # React 18 frontend
│   ├── src/
│   │   ├── pages/           # Page components (Dashboard, Onboarding, etc.)
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/           # Custom React hooks
│   │   └── lib/             # Utility functions
│   ├── package.json         # Frontend dependencies
│   └── .env.local           # Frontend environment variables
├── backend/                  # FastAPI Python backend
│   ├── server.py            # Main FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── .venv/               # Python virtual environment
├── package.json             # Root npm scripts
└── README.md               # This file
```

## Prerequisites

- **Node.js** (v16+)
- **Python** (v3.8+)
- **npm** or **yarn**

## Setup Instructions

### 1. Install Dependencies

**First time setup:**
```bash
npm run install:all
```

This installs both frontend and backend dependencies.

Or manually:
```bash
cd frontend
npm install
cd ..
```

### 2. Configure Environment

Create `.env.local` in the `frontend/` directory:
```env
REACT_APP_BACKEND_URL=http://localhost:5000
```

### 3. Backend Setup

Install Python dependencies:
```bash
cd backend
pip install -r requirements.txt
```

Create backend `.env` file with:
```env
MONGO_URL=your_mongodb_connection_string
DB_NAME=your_database_name
NEWS_API_KEY=your_news_api_key
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
CORS_ORIGINS=http://localhost:3000
```

## Running the Application

### Option 1: Run Both Services Together (Recommended)

From root directory in Command Prompt:
```bash
npm start
```

This runs both backend and frontend in parallel.

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
backend\.venv\Scripts\python.exe -m uvicorn server:app --host 0.0.0.0 --port 5000 --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/docs (Swagger UI)

## Features

- ✅ Multilingual news support (English, Hindi, Tamil, Telugu, Bengali)
- ✅ Personalized user profiles (profession, interests, sectors)
- ✅ AI-powered news briefings and story arcs
- ✅ Reading style customization (Quick Summary / Deep Analysis)
- ✅ RESTful API with FastAPI
- ✅ MongoDB database integration
- ✅ CORS-enabled for frontend communication

## Technology Stack

### Frontend
- React 18
- React Router v7
- TailwindCSS
- Craco (Create React App config override)
- Radix UI Components
- Framer Motion (animations)
- Axios (HTTP client)

### Backend
- FastAPI
- Motor (async MongoDB driver)
- Groq API (LLM)
- Google Generative AI
- Python-dotenv

## Available Commands

```bash
# Install all dependencies
npm run install:all

# Start both services
npm start

# Start backend only
npm run dev:backend

# Start frontend only
npm run dev:frontend

# Build frontend for production
npm run build:frontend
```

## Troubleshooting

### PowerShell Execution Policy Error
Use Command Prompt (cmd.exe) instead of PowerShell, or run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Dependency Conflicts
If npm install fails:
```bash
npm install --legacy-peer-deps
```

### Backend Connection Issues
- Ensure `.env` file is in `backend/` directory
- Check MongoDB connection string
- Verify API keys are set correctly

## Contributing

Please ensure all code follows the project conventions and passes linting checks before committing.

## License

Proprietary - ET-IntelliNews

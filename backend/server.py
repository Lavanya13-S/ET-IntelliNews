from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
import aiohttp
import json
from groq import Groq
import google.generativeai as genai

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# API Keys
NEWS_API_KEY = os.environ.get('NEWS_API_KEY')
GROQ_API_KEY = os.environ.get('GROQ_API_KEY')
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class UserProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    profession: str
    interests: List[str]
    sectors: List[str]
    language: str = "English"
    reading_style: str = "quick_summary"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserProfileCreate(BaseModel):
    profession: str
    interests: List[str]
    sectors: List[str]
    language: str = "English"
    reading_style: str = "quick_summary"

class Article(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    article_data: Dict[str, Any]
    ai_summary: Optional[str] = None
    sentiment: Optional[str] = None
    impact_score: Optional[float] = None
    why_matters: Optional[str] = None
    saved_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SaveArticleRequest(BaseModel):
    user_id: str
    article_data: Dict[str, Any]

class SummarizeRequest(BaseModel):
    article_title: str
    article_content: str
    user_profile: Optional[Dict[str, Any]] = None

class BriefingRequest(BaseModel):
    topic: str
    articles: List[Dict[str, Any]]
    user_profile: Optional[Dict[str, Any]] = None

class TranslateRequest(BaseModel):
    text: str
    target_language: str
    context: str = "business_news"

class AskRequest(BaseModel):
    article_content: str
    question: str

class NewsQuery(BaseModel):
    query: Optional[str] = None
    category: str = "business"
    page: int = 1

# Helper functions
async def fetch_news(query: Optional[str] = None, category: str = "business", page: int = 1):
    """Fetch news from NewsAPI"""
    url = "https://newsapi.org/v2/top-headlines" if not query else "https://newsapi.org/v2/everything"
    
    params = {
        "apiKey": NEWS_API_KEY,
        "language": "en",
        "pageSize": 20,
        "page": page
    }
    
    if query:
        params["q"] = query
        params["sortBy"] = "publishedAt"
    else:
        params["category"] = category
        params["country"] = "us"
    
    async with aiohttp.ClientSession() as session:
        async with session.get(url, params=params) as response:
            if response.status == 200:
                return await response.json()
            else:
                raise HTTPException(status_code=response.status, detail="Failed to fetch news")

async def groq_summarize(article_title: str, article_content: str, user_profile: Optional[Dict] = None):
    """Use Groq for fast summarization"""
    client = Groq(api_key=GROQ_API_KEY)
    
    profile_context = ""
    if user_profile:
        profile_context = f"\nUser follows: {', '.join(user_profile.get('interests', []))} and sectors: {', '.join(user_profile.get('sectors', []))}"
    
    prompt = f"""Analyze this business news article:

Title: {article_title}
Content: {article_content[:1000]}
{profile_context}

Provide:
1. 3-line summary
2. Sentiment (Bullish/Bearish/Neutral)
3. Impact score (0-10)
4. Why this matters to the user (personalized)

Format as JSON:
{{
  "summary": "...",
  "sentiment": "...",
  "impact_score": 0.0,
  "why_matters": "..."
}}"""
    
    response = client.messages.create(
        model="llama3-8b-8192",
        messages=[{"role": "user", "content": prompt}],
        system_prompt="You are a business news analyst. Provide concise, actionable summaries."
    )
    
    try:
        return json.loads(response.choices[0].message.content)
    except:
        return {
            "summary": response.choices[0].message.content[:200],
            "sentiment": "Neutral",
            "impact_score": 5.0,
            "why_matters": "Relevant to your interests"
        }

async def gemini_briefing(topic: str, articles: List[Dict], user_profile: Optional[Dict] = None):
    """Use Gemini for deep intelligence briefing"""
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel("gemini-2.5-pro")
    
    articles_text = "\n\n".join([f"Article {i+1}: {a.get('title', '')}\n{a.get('description', '')}" for i, a in enumerate(articles[:5])])
    
    prompt = f"""Create a comprehensive intelligence briefing on: {topic}

Based on these articles:
{articles_text}

Generate a detailed briefing with:
1. Executive Summary
2. Key Announcements
3. Winners & Losers
4. Sector Impact Analysis
5. Timeline of Events
6. Market Reaction
7. Risks & Opportunities
8. Future Outlook

Format as JSON with these sections."""
    
    response = model.generate_content(prompt)
    return response.text

async def gemini_translate(text: str, target_language: str, context: str = "business_news"):
    """Use Gemini for vernacular translation"""
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel("gemini-2.5-pro")
    
    prompt = f"""Translate this business news text to {target_language}:

{text}

IMPORTANT:
- Don't translate literally
- Simplify complex financial terms
- Use local examples where appropriate
- Preserve business meaning
- Make it accessible to {target_language} speakers

Provide only the translated text."""
    
    response = model.generate_content(prompt)
    return response.text

async def groq_ask(article_content: str, question: str):
    """Use Groq for fast Q&A"""
    client = Groq(api_key=GROQ_API_KEY)
    
    prompt = f"""Article: {article_content[:1500]}

Question: {question}

Provide a clear, concise answer based on the article."""
    
    response = client.messages.create(
        model="llama3-8b-8192",
        messages=[{"role": "user", "content": prompt}],
        system_prompt="You are a business news expert. Answer questions clearly and concisely."
    )
    
    return response.choices[0].message.content

# Routes
@api_router.get("/")
async def root():
    return {"message": "ET IntelliNews API"}

@api_router.post("/user/profile", response_model=UserProfile)
async def create_profile(input: UserProfileCreate):
    profile_dict = input.model_dump()
    profile_obj = UserProfile(**profile_dict)
    
    doc = profile_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.user_profiles.insert_one(doc)
    return profile_obj

@api_router.get("/user/profile/{user_id}", response_model=UserProfile)
async def get_profile(user_id: str):
    profile = await db.user_profiles.find_one({"id": user_id}, {"_id": 0})
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    
    if isinstance(profile['created_at'], str):
        profile['created_at'] = datetime.fromisoformat(profile['created_at'])
    
    return UserProfile(**profile)

@api_router.post("/news/fetch")
async def fetch_news_endpoint(query: NewsQuery):
    news_data = await fetch_news(query.query, query.category, query.page)
    return news_data

@api_router.post("/ai/summarize")
async def summarize_article(request: SummarizeRequest):
    result = await groq_summarize(request.article_title, request.article_content, request.user_profile)
    return result

@api_router.post("/ai/briefing")
async def create_briefing(request: BriefingRequest):
    result = await gemini_briefing(request.topic, request.articles, request.user_profile)
    return {"briefing": result}

@api_router.post("/ai/translate")
async def translate_text(request: TranslateRequest):
    result = await gemini_translate(request.text, request.target_language, request.context)
    return {"translated_text": result}

@api_router.post("/ai/ask")
async def ask_question(request: AskRequest):
    result = await groq_ask(request.article_content, request.question)
    return {"answer": result}

@api_router.post("/article/save", response_model=Article)
async def save_article(request: SaveArticleRequest):
    article_obj = Article(
        user_id=request.user_id,
        article_data=request.article_data
    )
    
    doc = article_obj.model_dump()
    doc['saved_at'] = doc['saved_at'].isoformat()
    
    await db.saved_articles.insert_one(doc)
    return article_obj

@api_router.get("/article/saved/{user_id}", response_model=List[Article])
async def get_saved_articles(user_id: str):
    articles = await db.saved_articles.find({"user_id": user_id}, {"_id": 0}).to_list(100)
    
    for article in articles:
        if isinstance(article['saved_at'], str):
            article['saved_at'] = datetime.fromisoformat(article['saved_at'])
    
    return [Article(**a) for a in articles]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
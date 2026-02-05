from fastapi import FastAPI, APIRouter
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


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContentUpdate(BaseModel):
    content_key: str  # e.g., "hero.title", "about.description"
    content_value: str

class ContentResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    content_key: str
    content_value: str
    updated_at: str

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Content Management API
@api_router.get("/content")
async def get_all_content():
    """Get all editable content"""
    content_list = await db.site_content.find({}, {"_id": 0}).to_list(1000)
    # Convert to dict with content_key as key
    content_dict = {item['content_key']: item['content_value'] for item in content_list}
    return content_dict

@api_router.put("/content")
async def update_content(update: ContentUpdate):
    """Update a single content item"""
    now = datetime.now(timezone.utc).isoformat()
    
    await db.site_content.update_one(
        {"content_key": update.content_key},
        {"$set": {
            "content_key": update.content_key,
            "content_value": update.content_value,
            "updated_at": now
        }},
        upsert=True
    )
    
    return {"success": True, "content_key": update.content_key}

@api_router.post("/content/bulk")
async def update_bulk_content(updates: List[ContentUpdate]):
    """Update multiple content items at once"""
    now = datetime.now(timezone.utc).isoformat()
    
    for update in updates:
        await db.site_content.update_one(
            {"content_key": update.content_key},
            {"$set": {
                "content_key": update.content_key,
                "content_value": update.content_value,
                "updated_at": now
            }},
            upsert=True
        )
    
    return {"success": True, "updated_count": len(updates)}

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
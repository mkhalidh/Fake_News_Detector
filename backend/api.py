from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime

from pydantic import BaseModel
import jwt
from passlib.context import CryptContext
from typing import Optional, List
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()





# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
client = MongoClient(MONGO_URI)
db = client.fake_news_db

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT settings
SECRET_KEY = os.getenv("JWT_SECRET", "your-secret-key")
ALGORITHM = "HS256"

# Models
class UserCreate(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class PredictionCreate(BaseModel):
    text: str
    user_id: str

class Prediction(BaseModel):
    text: str
    result: str
    created_at: datetime

# Authentication
def create_access_token(data: dict):
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("user_id")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return user_id
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

# Routes
@app.post("/signup")
async def signup(user: UserCreate):
    if db.users.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(user.password)
    user_dict = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password,
        "created_at": datetime.utcnow()
    }
    
    result = db.users.insert_one(user_dict)
    token = create_access_token({"user_id": str(result.inserted_id)})
    
    return {"token": token, "user_id": str(result.inserted_id)}

@app.post("/login")
async def login(user: UserLogin):
    db_user = db.users.find_one({"email": user.email})
    if not db_user or not pwd_context.verify(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    token = create_access_token({"user_id": str(db_user["_id"])})
    return {"token": token, "user_id": str(db_user["_id"])}

@app.post("/predict")
async def predict(text: str, token: str):
    user_id = get_current_user(token)
    
    # Your existing prediction logic here
    result = "Real News" if len(text) > 100 else "Fake News"  # Placeholder logic
    
    # Save prediction to DB
    prediction = {
        "user_id": ObjectId(user_id),
        "text": text,
        "result": result,
        "created_at": datetime.utcnow()
    }
    db.predictions.insert_one(prediction)
    
    return {"prediction": result}

@app.get("/user/stats")
async def get_user_stats(token: str):
    user_id = get_current_user(token)
    
    # Get user's predictions
    predictions = list(db.predictions.find({"user_id": ObjectId(user_id)}))
    
    # Calculate stats
    total_predictions = len(predictions)
    real_count = sum(1 for p in predictions if p["result"] == "Real News")
    fake_count = total_predictions - real_count
    
    # Get predictions over time (last 7 days)
    recent_predictions = list(db.predictions
        .find({"user_id": ObjectId(user_id)})
        .sort("created_at", -1)
        .limit(7))
    
    timeline_data = [
        {
            "date": p["created_at"].strftime("%Y-%m-%d"),
            "result": p["result"]
        } for p in recent_predictions
    ]
    
    return {
        "total_predictions": total_predictions,
        "real_count": real_count,
        "fake_count": fake_count,
        "timeline_data": timeline_data
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
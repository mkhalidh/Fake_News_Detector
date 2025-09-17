from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize
from pathlib import Path
import numpy as np

# -------------------------------
# NLTK setup
# -------------------------------
nltk.download('stopwords', quiet=True)
nltk.download('punkt', quiet=True)
nltk.download('wordnet', quiet=True)

# -------------------------------
# Model & Vectorizer Paths
# -------------------------------
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "model.joblib"
VECTORIZER_PATH = BASE_DIR / "models" / "vectorizer.joblib"

# -------------------------------
# Load Model & Vectorizer
# -------------------------------
try:
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
except FileNotFoundError:
    raise FileNotFoundError(
        f"Model or vectorizer not found. Make sure {MODEL_PATH} and {VECTORIZER_PATH} exist."
    )

# -------------------------------
# Preprocessing function
# -------------------------------
stop_words = set(stopwords.words("english"))
lemmatizer = WordNetLemmatizer()

def clean_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^\w\s]", "", text)
    words = word_tokenize(text)
    words = [w for w in words if w not in stop_words]
    words = [lemmatizer.lemmatize(w) for w in words]
    return " ".join(words)

# -------------------------------
# FastAPI App
# -------------------------------
app = FastAPI(title="Fake News Detector API")

# Enable CORS
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------
# Input Schema
# -------------------------------
class NewsInput(BaseModel):
    text: str

# -------------------------------
# Routes
# -------------------------------
@app.get("/")
def home():
    return {"message": "Fake News Detector API is running 🚀"}

@app.post("/predict")
def predict_news(data: NewsInput):
    try:
        # Clean and vectorize text
        cleaned = clean_text(data.text)
        vectorized = vectorizer.transform([cleaned])

        # Get prediction and probability
        prediction = model.predict(vectorized)[0]
        probabilities = model.predict_proba(vectorized)[0]
        confidence = round(float(np.max(probabilities)) * 100, 2)

        # Format result
        result = "Real News" if prediction == 1 else "Fake News"

        return {
            "prediction": result,
            "confidence": confidence,
            "success": True,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

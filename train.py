import pandas as pd
from pathlib import Path
import re
import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize

# =======================
# NLTK downloads (sirf first run pe)
# =======================
nltk.download('stopwords')
nltk.download('punkt_tab')  
nltk.download('punkt')
nltk.download('wordnet')

# =======================
# Step-1: Load Dataset
# =======================
data_path = Path("data")

df_fake = pd.read_csv(data_path / "Fake.csv")
df_true = pd.read_csv(data_path / "True.csv")

print("Fake shape:", df_fake.shape)
print("True shape:", df_true.shape)

print("\nFake News Sample:")
print(df_fake.head(2))

print("\nReal News Sample:")
print(df_true.head(2))

# =======================
# Step-2: Combine + EDA
# =======================
df_fake["label"] = 0   # 0 = Fake
df_true["label"] = 1   # 1 = Real

df = pd.concat([df_fake, df_true], axis=0).reset_index(drop=True)
print("\nCombined Dataset Shape:", df.shape)

print("\nClass Distribution:")
print(df['label'].value_counts())

print("\nMissing values:")
print(df.isnull().sum())

df['text_length'] = df['text'].apply(lambda x: len(str(x).split()))
print("\nArticle length statistics:")
print("Average length:", df['text_length'].mean())
print("Minimum length:", df['text_length'].min())
print("Maximum length:", df['text_length'].max())
print("Median length:", df['text_length'].median())

# =======================
# Step-3: Preprocessing
# =======================
stop_words = set(stopwords.words('english'))
lemmatizer = WordNetLemmatizer()

def clean_text(text):
    # 1. Lowercase
    text = text.lower()
    # 2. Remove punctuation
    text = re.sub(r'[^\w\s]', '', text)
    # 3. Tokenization
    words = word_tokenize(text)
    # 4. Stopwords removal
    words = [w for w in words if w not in stop_words]
    # 5. Lemmatization
    words = [lemmatizer.lemmatize(w) for w in words]
    return " ".join(words)

# Apply cleaning to dataset
df['clean_text'] = df['text'].apply(clean_text)

# Show before vs after example
print("\n=== Text Cleaning Examples ===")
for i in range(3):  
    print(f"\nSample {i+1}")
    print("Original:", df['text'].iloc[i][:200], "...")
    print("Cleaned :", df['clean_text'].iloc[i][:200], "...")

# =======================
# Step-4: TF-IDF Features
# =======================
from sklearn.feature_extraction.text import TfidfVectorizer

vectorizer = TfidfVectorizer(max_features=5000)  
X = vectorizer.fit_transform(df['clean_text'])   # Features
y = df['label']                                  # Labels

print("\nTF-IDF Matrix Shape:", X.shape)
print("\nSample Features:", vectorizer.get_feature_names_out()[:20])
print("\nFirst Article Vector (first 10 features):")
print(X[0].toarray()[0][:10])

# =======================
# Step-5: Train/Test Split
# =======================
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("Train shape:", X_train.shape)
print("Test shape :", X_test.shape)

# =======================
# Step-6: Train Logistic Regression Model
# =======================
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

model = LogisticRegression(max_iter=200)
model.fit(X_train, y_train)

# Predict
y_pred = model.predict(X_test)

# =======================
# Step-7: Evaluation
# =======================
print("\nModel Performance on Test Data:")
print("Accuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))
print("\nConfusion Matrix:\n", confusion_matrix(y_test, y_pred))


# =======================
# Step-8: Save Model & Vectorizer
# =======================
import joblib
from pathlib import Path

models_dir = Path("models")
models_dir.mkdir(parents=True, exist_ok=True)

joblib.dump(vectorizer, models_dir / "vectorizer.joblib")
joblib.dump(model, models_dir / "model.joblib")

print("✅ Model & Vectorizer saved in 'models/' folder")

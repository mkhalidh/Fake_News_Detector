import { predictionApi, authApi, mlApi } from './config';

// ---------------------------
// Prediction APIs
// ---------------------------

export const createPrediction = async ({ text }) => {
  try {
    // 1️⃣ Get prediction from ML model
    const mlResponse = await mlApi.post("/predict", { text });

    if (!mlResponse.data.success) {
      throw new Error("Failed to get prediction from ML model");
    }

    // 2️⃣ Save prediction to user history
    const saveResponse = await predictionApi.post("/", {
      text,
      result: mlResponse.data.prediction,
      confidence: mlResponse.data.confidence,
    });

    const saved = saveResponse.data.data.prediction; // <-- extract nested prediction

    return {
      ...mlResponse.data,
      id: saved._id,
      savedAt: saved.createdAt,
    };
  } catch (error) {
    console.error("Prediction API error:", error);
    throw error.response?.data || error.message;
  }
};





export const getPrediction = async (id) => {
  try {
    const response = await predictionApi.get(`/${id}`);
    return response.data.data.prediction;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deletePrediction = async (id) => {
  try {
    await predictionApi.delete(`/${id}`);
    return true;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// ---------------------------
// User Stats APIs
// ---------------------------

export const getUserStats = async () => {
  try {
    const response = await predictionApi.get('/stats');
    return response.data.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getUserPredictions = async (page = 1, limit = 10) => {
  try {
    const response = await predictionApi.get(`/history?page=${page}&limit=${limit}`);
    return response.data.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// ---------------------------
// Public / Trending APIs
// ---------------------------

export const getTrendingPredictions = async () => {
  try {
    const response = await predictionApi.get("/trending");
    return response.data.data.trending || []; // ✅ directly array return
  } catch (error) {
    throw error.response?.data || error.message;
  }
};



export const getPublicStats = async () => {
  try {
    const response = await predictionApi.get('/stats/public');
    return response.data.data.stats;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// ---------------------------
// News Analysis APIs
// ---------------------------

export const analyzeText = async (text) => {
  try {
    const response = await mlApi.post("/analyze", { text });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

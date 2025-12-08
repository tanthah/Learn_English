// backend/src/config/deepseek.js
import OpenAI from "openai";

const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/v1"
});

export default deepseek;
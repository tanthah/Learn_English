// backend/src/config/deepseek.js
import OpenAI from "openai";

const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-68cdc8121876424c8b3718a825ef3c7c",
  baseURL: process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/v1"
});

export default deepseek;
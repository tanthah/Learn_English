// frontend/src/services/chatService.js
import api from "./api";

export const sendMessage = (message, sessionId = null, rolePlay = null) => {
  return api.post("/chat", { message, sessionId, rolePlay });
};

export const getChatHistory = (page = 1, limit = 10) => {
  return api.get("/chat/history", { params: { page, limit } });
};

export const getSession = (sessionId) => {
  return api.get(`/chat/session/${sessionId}`);
};

export const deleteSession = (sessionId) => {
  return api.delete(`/chat/session/${sessionId}`);
};

export const explainWord = (word) => {
  return api.post("/chat/explain", { word });
};

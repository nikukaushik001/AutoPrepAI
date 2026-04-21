import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});

export const uploadResume = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/upload-resume", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const analyzeResume = (text = "") =>
  api.post("/analyze-resume", { text });

export const getQuestions = (role) =>
  api.get("/questions", { params: { role } });

export const evaluateAnswer = (question, answer, keywords = [], role = "general") =>
  api.post("/evaluate-answer", { question, answer, keywords, role });

export const getDashboardData = () => api.get("/dashboard-data");

export default api;

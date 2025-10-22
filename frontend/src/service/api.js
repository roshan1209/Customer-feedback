import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
});

export const submitFeedback = (data) => api.post("/", data);
export const getAllFeedback = () => api.get("/");

export default api;

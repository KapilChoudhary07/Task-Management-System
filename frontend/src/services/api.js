import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_URL  || "http://localhost:5000";const normalizedBaseURL = API_BASE_URL.endsWith("/api/v1")
  ? API_BASE_URL
  : `${API_BASE_URL.replace(/\/$/, "")}/api/v1`;

const API = axios.create({
  baseURL: normalizedBaseURL,

});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;

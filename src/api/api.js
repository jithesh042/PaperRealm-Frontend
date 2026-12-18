import axios from "axios";

const api = axios.create({
<<<<<<< HEAD
  baseURL: "http://localhost:5000/api",
=======
  baseURL: import.meta.env.VITE_URL + "/api", // ✅ uses .env variable
>>>>>>> c8c6af1760d4649f6f5db3109903cae19542b742
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

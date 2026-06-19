import axios from "axios";

const api = axios.create({
  baseURL: "https://books-explorer-backend.onrender.com"
});

export default api;
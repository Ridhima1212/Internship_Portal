import axios from "axios";

// set your backend URL here
const API = axios.create({ baseURL: "http://127.0.0.1:8000" });

// Example requests
export const login = (data) => API.post("/login", data);
export const register = (data) => API.post("/register", data);
export const getInternships = () => API.get("/internships");

export default API;

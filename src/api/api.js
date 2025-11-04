import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3333", // Change this to your backend URL
});

// Example signup call
export const signupUser = (userData) => API.post("/signup", userData);
export const loginUser = (userData) => API.post("/login", userData);
export const cityData = (namePrefix) => API.get("/cities", namePrefix)

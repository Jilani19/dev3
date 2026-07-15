<<<<<<< HEAD
import axios from "axios"; import { setupInterceptors } from "./interceptors"; export const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL, timeout: 10000, headers: { "Content-Type": "application/json" } }); setupInterceptors(api);
=======
import axios from "axios";

export const api = axios.create({
  baseURL: "https://directoryv2-backend.onrender.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
>>>>>>> 7b6a22950e45d1f175e364b0ebf3835dcdc374ae

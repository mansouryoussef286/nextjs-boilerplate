// src/lib/api.ts
import axios, { AxiosError } from "axios";

const axiosApi = axios.create({
  baseURL: "http://localhost:3002/api", // keep this in .env.local
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
const api = {
  Get: async <T>(url: string, params?: object): Promise<T | null> => {
      const { data } = await axiosApi.get<T>(url, { params });
      return data; // return fallback value instead of throwing
  },

  Post: async <T>(url: string, params?: object): Promise<T | null> => {
    const { data } = await axiosApi.post<T>(url, { params });
    return data;
  },
};
export default api;

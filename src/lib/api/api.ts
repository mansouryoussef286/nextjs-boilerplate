import "server-only";
import { auth } from "@clerk/nextjs/server";
import axios, { AxiosError } from "axios";

const axiosApi = axios.create({
  baseURL: "http://localhost:3002/api", // keep this in .env.local
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

async function getToken(options?: { template?: string }) {
  const { getToken } = await auth();
  const token = await getToken();
  // console.log("🔑 Clerk API token:", token);
  return token;
}

async function embedTokenToHeaders() {
const token = await getToken();
  if (token) {
    axiosApi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
}

const api = {
  Get: async <T>(url: string, params?: object): Promise<T | null> => {
    await embedTokenToHeaders();
    const { data } = await axiosApi.get<T>(url, { params });
    return data; // return fallback value instead of throwing
  },

  Post: async <T>(url: string, params?: object): Promise<T | null> => {
    await embedTokenToHeaders();
    const { data } = await axiosApi.post<T>(url, { params });
    return data;
  },
};
export default api;

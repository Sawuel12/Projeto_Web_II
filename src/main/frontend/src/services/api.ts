import axios from "axios";
import { obterToken, sair } from "./auth";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// ENVIA O TOKEN EM TODA REQUISIÇÃO
api.interceptors.request.use((config) => {
  const token = obterToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// TOKEN VENCIDO OU INVÁLIDO (401): volta para o login
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const url = erro.config?.url ?? "";

    if (erro.response?.status === 401 && !url.includes("/login")) {
      sair();
      window.location.href = "/login";
    }

    return Promise.reject(erro);
  }
);

export default api;
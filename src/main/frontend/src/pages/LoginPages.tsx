import axios from "axios";
import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import api from "../services/api";
import { obterToken, salvarSessao, type Sessao } from "../services/auth";
import Botao from "../components/Botao";

const campo =
  "mb-3 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  // JÁ ESTÁ LOGADO: vai direto para a Home
  if (obterToken()) {
    return <Navigate to="/" replace />;
  }

  async function entrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setEnviando(true);

    try {
      const resposta = await api.post<Sessao>("/login", { username, senha });
      salvarSessao(resposta.data);
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setErro("Usuário ou senha inválidos");
      } else {
        setErro("Não foi possível conectar ao servidor.");
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={entrar}
        className="mx-auto mt-16 max-w-sm rounded-lg bg-white p-6 shadow"
      >
        <h1 className="mb-4 text-2xl font-bold text-gray-800">Entrar</h1>

        <input
          className={campo}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Usuário"
          autoComplete="username"
          required
        />

        <input
          className={campo}
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Senha"
          autoComplete="current-password"
          required
        />

        {erro && <p className="mb-3 text-red-600">{erro}</p>}

        <Botao type="submit" className="w-full py-2" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </Botao>
      </form>
    </div>
  );
}

export default LoginPage;
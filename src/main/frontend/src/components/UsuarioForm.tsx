import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import type { Usuario } from "../types/usuario";
import Botao from "./Botao";

interface UsuarioFormProps {
  onUsuarioSalvo: () => void;
  usuarioEditando?: Usuario | null;
}

const campo =
  "rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

function UsuarioForm({
  onUsuarioSalvo,
  usuarioEditando,
}: UsuarioFormProps) {
  const navigate = useNavigate();

  const [nome, setNome] = useState(usuarioEditando?.nome ?? "");
  const [username, setUsername] = useState(usuarioEditando?.username ?? "");
  const [email, setEmail] = useState(usuarioEditando?.email ?? "");
  const [senha, setSenha] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const dados = { nome, username, email };

    try {
      if (usuarioEditando) {
        await api.put(`/usuarios/${usuarioEditando.id}`, dados);
      } else {
        await api.post("/usuarios", { ...dados, senha });
      }

      onUsuarioSalvo();
      navigate("/usuarios");
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      alert("Erro ao salvar o usuário. Verifique os dados informados.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 grid gap-3 rounded-lg bg-white p-4 shadow md:grid-cols-2"
    >
      <input
        className={campo}
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome"
        required
      />

      <input
        className={campo}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
      />

      <input
        className={campo}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
        required
      />

      {!usuarioEditando && (
        <input
          className={campo}
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Senha (mínimo 8 caracteres)"
          minLength={8}
          required
          autoComplete="new-password"
        />
      )}

      <Botao type="submit" className="md:col-span-2 md:justify-self-start">
        {usuarioEditando ? "Salvar alterações" : "Cadastrar"}
      </Botao>
    </form>
  );
}

export default UsuarioForm;
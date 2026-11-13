import { type FormEvent, useState, useEffect } from "react";
import api from "../services/api";
import type { Permissao } from "../types/permissoes";
import Botao from "./Botao";

interface PermissaoFormProps {
  onPermissaoSalva: () => void;
  permissaoEditando?: Permissao | null;
}

const campo =
  "rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

function PermissaoForm({
  onPermissaoSalva,
  permissaoEditando,
}: PermissaoFormProps) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  // ATUALIZAR OS CAMPOS AO SELECIONAR UMA PERMISSÃO
  useEffect(() => {
    setNome(permissaoEditando?.nome ?? "");
    setDescricao(permissaoEditando?.descricao ?? "");
  }, [permissaoEditando]);

  // CADASTRAR OU EDITAR PERMISSÃO
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const dados = { nome, descricao };

    try {
      if (permissaoEditando) {
        await api.put(`/permissoes/${permissaoEditando.id}`, dados);
      } else {
        await api.post("/permissoes", dados);
      }

      onPermissaoSalva();
    } catch (error) {
      console.error("Erro ao salvar permissão:", error);
      alert("Erro ao salvar a permissão.");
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
        placeholder="Nome (ex: ADMIN)"
        required
      />

      <input
        className={campo}
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição da permissão"
        required
      />

      <Botao type="submit" className="md:col-span-2 md:justify-self-start">
        {permissaoEditando ? "Salvar alterações" : "Cadastrar"}
      </Botao>
    </form>
  );
}

export default PermissaoForm;
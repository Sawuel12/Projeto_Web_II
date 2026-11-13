import { type FormEvent, useState, useEffect } from "react";
import api from "../services/api";
import type { Categoria } from "../types/categoria";
import Botao from "./Botao";

interface CategoriaFormProps {
  onCategoriaSalva: () => void;
  categoriaEditando?: Categoria | null;
}

const campo =
  "rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

function CategoriaForm({
  onCategoriaSalva,
  categoriaEditando,
}: CategoriaFormProps) {
  const [nome, setNome] = useState("");
  const [ativa, setAtiva] = useState(true);

  // ATUALIZAR OS CAMPOS AO SELECIONAR UMA CATEGORIA
  useEffect(() => {
    setNome(categoriaEditando?.nome ?? "");
    setAtiva(categoriaEditando?.ativa ?? true);
  }, [categoriaEditando]);

  // CADASTRAR OU EDITAR CATEGORIA
  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const dados = { nome, ativa };

    try {
      if (categoriaEditando) {
        await api.put(`/categorias/${categoriaEditando.id}`, dados);
      } else {
        await api.post("/categorias", dados);
      }

      onCategoriaSalva();
    } catch (error) {
      console.error("Erro ao salvar categoria:", error);
      alert("Erro ao salvar a categoria.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-3 rounded-lg bg-white p-4 shadow md:flex-row md:items-center"
    >
      <input
        className={`${campo} md:flex-1`}
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome da Categoria"
        required
      />

      <label className="flex items-center gap-2 text-gray-700">
        <input
          type="checkbox"
          checked={ativa}
          onChange={(e) => setAtiva(e.target.checked)}
        />
        Ativa
      </label>

      <Botao type="submit">
        {categoriaEditando ? "Salvar alterações" : "Cadastrar"}
      </Botao>
    </form>
  );
}

export default CategoriaForm;
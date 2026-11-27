import axios from "axios";
import { type FormEvent, useState } from "react";
import api from "../services/api";
import type { Categoria } from "../types/categoria";
import type { Filme } from "../types/filme";
import Botao from "./Botao";

interface FilmeFormProps {
  onFilmeSalvo: () => void;
  filmeEditando?: Filme | null;
  categorias: Categoria[];
}

const campo =
  "rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

// MENSAGEM QUE O BACK-END MANDOU (ou uma mensagem padrão)
function mensagemDeErro(error: unknown) {
  if (axios.isAxiosError<{ detail?: string; message?: string }>(error)) {
    const dados = error.response?.data;

    if (dados?.detail) return dados.detail;
    if (dados?.message) return dados.message;
  }

  return "Erro ao salvar o filme.";
}

function FilmeForm({
  onFilmeSalvo,
  filmeEditando,
  categorias,
}: FilmeFormProps) {
  const [titulo, setTitulo] = useState(filmeEditando?.titulo ?? "");
  const [descricao, setDescricao] = useState(filmeEditando?.descricao ?? "");
  const [categoriaId, setCategoriaId] = useState(
    filmeEditando?.categoria ? String(filmeEditando.categoria.id) : ""
  );

  // SÓ MOSTRA CATEGORIAS ATIVAS (mantém a do filme que está sendo editado)
  const opcoes = categorias.filter(
    (categoria) =>
      categoria.ativa || categoria.id === filmeEditando?.categoria?.id
  );

  // CADASTRAR OU EDITAR FILME
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const dados = {
      titulo,
      descricao,
      categoriaId: categoriaId === "" ? null : Number(categoriaId),
    };

    try {
      if (filmeEditando) {
        await api.put(`/filmes/${filmeEditando.id}`, dados);
      } else {
        await api.post("/filmes", dados);
      }

      onFilmeSalvo();
    } catch (error) {
      console.error("Erro ao salvar filme:", error);
      alert(mensagemDeErro(error));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 grid gap-3 rounded-lg bg-white p-4 shadow md:grid-cols-2"
    >
      <input
        className={campo}
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Título do filme"
        required
      />

      <select
        className={campo}
        value={categoriaId}
        onChange={(e) => setCategoriaId(e.target.value)}
      >
        <option value="">Sem categoria</option>

        {opcoes.map((categoria) => (
          <option key={categoria.id} value={categoria.id}>
            {categoria.nome}
          </option>
        ))}
      </select>

      <textarea
        className={`${campo} md:col-span-2`}
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição do filme (opcional)"
        rows={3}
        maxLength={1000}
      />

      <Botao type="submit" className="md:col-span-2 md:justify-self-start">
        {filmeEditando ? "Salvar alterações" : "Cadastrar"}
      </Botao>
    </form>
  );
}

export default FilmeForm;
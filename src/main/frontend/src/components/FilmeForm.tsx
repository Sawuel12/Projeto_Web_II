import { type FormEvent, useState } from "react";
import api from "../services/api";
import { mensagemDeErro } from "../services/erro";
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
  const [nota, setNota] = useState("");
  const [opiniao, setOpiniao] = useState("");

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
        // NO CADASTRO O FILME JÁ NASCE COM A PRIMEIRA NOTA E OPINIÃO
        await api.post("/filmes", { ...dados, nota: Number(nota), opiniao });
      }

      onFilmeSalvo();
    } catch (error) {
      console.error("Erro ao salvar filme:", error);
      alert(mensagemDeErro(error, "Erro ao salvar o filme."));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-lg bg-white p-4 shadow md:grid-cols-2"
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

      {/* NOTA: só aparece ao cadastrar (depois, as notas ficam em "Avaliações") */}
      {!filmeEditando && (
        <select
          className={campo}
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          required
        >
          <option value="" disabled>
            Sua nota (0 a 10)
          </option>

          {Array.from({ length: 11 }, (_, valor) => (
            <option key={valor} value={valor}>
              {valor}
            </option>
          ))}
        </select>
      )}

      <textarea
        className={`${campo} md:col-span-2`}
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição do filme (opcional)"
        rows={3}
        maxLength={1000}
      />

      {/* OPINIÃO: só aparece ao cadastrar (depois, fica em "Avaliações") */}
      {!filmeEditando && (
        <textarea
          className={`${campo} md:col-span-2`}
          value={opiniao}
          onChange={(e) => setOpiniao(e.target.value)}
          placeholder="O que você achou do filme? (opcional)"
          rows={3}
          maxLength={2000}
        />
      )}

      <Botao type="submit" className="md:col-span-2 md:justify-self-start">
        {filmeEditando ? "Salvar alterações" : "Cadastrar"}
      </Botao>
    </form>
  );
}

export default FilmeForm;
import { useCallback, useEffect, useState } from "react";

import api from "../services/api";
import type { Categoria } from "../types/categoria";
import type { Filme } from "../types/filme";

import FilmeForm from "../components/FilmeForm";
import FilmeList from "../components/FilmeList";

function FilmesPage() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [editando, setEditando] = useState<Filme | null>(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [versaoForm, setVersaoForm] = useState(0);

  // BUSCAR FILMES
  const carregarFilmes = useCallback(async () => {
    try {
      const resposta = await api.get<Filme[]>("/filmes");
      setFilmes(resposta.data);
      setErro(null);
    } catch (error) {
      console.error("Erro ao buscar filmes:", error);
      setErro("Não foi possível carregar os filmes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregarFilmes();
  }, [carregarFilmes]);

  // BUSCAR CATEGORIAS (para o select do formulário)
  useEffect(() => {
    async function carregarCategorias() {
      try {
        const resposta = await api.get<Categoria[]>("/categorias");
        setCategorias(resposta.data);
      } catch (error) {
        console.error("Erro ao buscar categorias:", error);
      }
    }

    void carregarCategorias();
  }, []);

  // EXCLUIR FILME
  async function excluirFilme(id: number) {
    if (!window.confirm("Excluir este filme e todas as suas avaliações?")) {
      return;
    }

    try {
      await api.delete(`/filmes/${id}`);

      if (editando?.id === id) {
        setEditando(null);
        setVersaoForm((anterior) => anterior + 1);
      }

      await carregarFilmes();
    } catch (error) {
      console.error("Erro ao excluir filme:", error);
      alert("Erro ao excluir o filme.");
    }
  }

  // ATUALIZAR APÓS SALVAR
  function filmeSalvo() {
    setEditando(null);
    setVersaoForm((anterior) => anterior + 1);
    void carregarFilmes();
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Meus filmes</h1>

      <FilmeForm
        key={`${editando?.id ?? "novo"}-${versaoForm}`}
        filmeEditando={editando}
        categorias={categorias}
        onFilmeSalvo={filmeSalvo}
      />

      {loading ? (
        <p className="text-gray-600">Carregando filmes...</p>
      ) : erro ? (
        <p className="text-red-600">{erro}</p>
      ) : (
        <FilmeList
          filmes={filmes}
          onEditar={setEditando}
          onExcluir={excluirFilme}
        />
      )}
    </section>
  );
}

export default FilmesPage;
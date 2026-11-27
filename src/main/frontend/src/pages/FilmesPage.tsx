import { useCallback, useEffect, useMemo, useState } from "react";

import api from "../services/api";
import type { Categoria } from "../types/categoria";
import type { Filme, FiltrosFilme } from "../types/filme";

import AvaliacoesModal from "../components/AvaliacoesModal";
import Botao from "../components/Botao";
import FilmeFiltros from "../components/FilmeFiltros";
import FilmeForm from "../components/FilmeForm";
import FilmeList from "../components/FilmeList";
import Modal from "../components/Modal";

const filtrosIniciais: FiltrosFilme = {
  categoriaId: "",
  de: "",
  ate: "",
  notaMinima: "",
  ordem: "recentes",
};

function FilmesPage() {
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [formAberto, setFormAberto] = useState(false);
  const [editando, setEditando] = useState<Filme | null>(null);
  const [filtros, setFiltros] = useState<FiltrosFilme>(filtrosIniciais);
  const [filmeAvaliacoes, setFilmeAvaliacoes] = useState<Filme | null>(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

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

  // GÊNEROS QUE APARECEM NOS FILMES DO USUÁRIO (opções do filtro)
  const generos = useMemo(() => {
    const porId = new Map<number, Categoria>();

    for (const filme of filmes) {
      if (filme.categoria) {
        porId.set(filme.categoria.id, filme.categoria);
      }
    }

    return [...porId.values()].sort((a, b) =>
      a.nome.localeCompare(b.nome, "pt-BR")
    );
  }, [filmes]);

  const temFilmeSemGenero = filmes.some((filme) => filme.categoria === null);

  // APLICAR OS FILTROS E A ORDENAÇÃO
  const filmesVisiveis = useMemo(() => {
    const filtrados = filmes.filter((filme) => {
      // GÊNERO
      if (filtros.categoriaId === "sem") {
        if (filme.categoria !== null) return false;
      } else if (filtros.categoriaId !== "") {
        if (String(filme.categoria?.id) !== filtros.categoriaId) return false;
      }

      // NOTA MÍNIMA (usa a última nota cadastrada)
      if (filtros.notaMinima !== "") {
        const nota = filme.ultimaNota;

        if (typeof nota !== "number" || nota < Number(filtros.notaMinima)) {
          return false;
        }
      }

      // DATA DE MODIFICAÇÃO (compara só o dia: aaaa-mm-dd)
      const dia = filme.dataModificacao?.slice(0, 10) ?? "";

      if (filtros.de !== "" && (dia === "" || dia < filtros.de)) return false;
      if (filtros.ate !== "" && (dia === "" || dia > filtros.ate)) return false;

      return true;
    });

    return filtrados.sort((a, b) => {
      if (filtros.ordem === "titulo") {
        return a.titulo.localeCompare(b.titulo, "pt-BR");
      }

      // MELHOR NOTA PRIMEIRO (filmes sem nota ficam no fim)
      if (filtros.ordem === "nota") {
        const notaA = a.ultimaNota ?? -1;
        const notaB = b.ultimaNota ?? -1;

        if (notaA !== notaB) return notaB - notaA;

        return a.titulo.localeCompare(b.titulo, "pt-BR");
      }

      const dataA = a.dataModificacao ?? "";
      const dataB = b.dataModificacao ?? "";

      return filtros.ordem === "recentes"
        ? dataB.localeCompare(dataA)
        : dataA.localeCompare(dataB);
    });
  }, [filmes, filtros]);

  // ABRIR E FECHAR O POP-UP DE CADASTRO/EDIÇÃO
  function abrirNovoFilme() {
    setEditando(null);
    setFormAberto(true);
  }

  function abrirEdicao(filme: Filme) {
    setEditando(filme);
    setFormAberto(true);
  }

  function fecharFormulario() {
    setEditando(null);
    setFormAberto(false);
  }

  // ATUALIZAR APÓS SALVAR
  function filmeSalvo() {
    fecharFormulario();
    void carregarFilmes();
  }

  // EXCLUIR FILME
  async function excluirFilme(id: number) {
    if (!window.confirm("Excluir este filme e todas as suas avaliações?")) {
      return;
    }

    try {
      await api.delete(`/filmes/${id}`);
      await carregarFilmes();
    } catch (error) {
      console.error("Erro ao excluir filme:", error);
      alert("Erro ao excluir o filme.");
    }
  }

  return (
    <section>
      {/* TÍTULO E BOTÃO DE CADASTRO NO CANTO SUPERIOR */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold text-gray-800">
          Meu catálogo de filmes
        </h1>

        <Botao onClick={abrirNovoFilme}>Novo filme</Botao>
      </div>

      {loading ? (
        <p className="text-gray-600">Carregando filmes...</p>
      ) : erro ? (
        <p className="text-red-600">{erro}</p>
      ) : (
        <>
          {filmes.length > 0 && (
            <>
              <FilmeFiltros
                filtros={filtros}
                generos={generos}
                temFilmeSemGenero={temFilmeSemGenero}
                onChange={setFiltros}
                onLimpar={() => setFiltros(filtrosIniciais)}
              />

              <p className="mb-2 text-sm text-gray-600">
                Mostrando {filmesVisiveis.length} de {filmes.length}{" "}
                {filmes.length === 1 ? "filme" : "filmes"}
              </p>
            </>
          )}

          {filmes.length > 0 && filmesVisiveis.length === 0 ? (
            <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
              Nenhum filme encontrado com esses filtros.
            </p>
          ) : (
            <FilmeList
              filmes={filmesVisiveis}
              onAvaliacoes={setFilmeAvaliacoes}
              onEditar={abrirEdicao}
              onExcluir={excluirFilme}
            />
          )}
        </>
      )}

      {/* POP-UP DE CADASTRO / EDIÇÃO DE FILME */}
      {formAberto && (
        <Modal
          titulo={editando ? "Editar filme" : "Novo filme"}
          onFechar={fecharFormulario}
        >
          <FilmeForm
            filmeEditando={editando}
            categorias={categorias}
            onFilmeSalvo={filmeSalvo}
          />
        </Modal>
      )}

      {/* POP-UP DE AVALIAÇÕES */}
      {filmeAvaliacoes && (
        <AvaliacoesModal
          filme={filmeAvaliacoes}
          onFechar={() => setFilmeAvaliacoes(null)}
          onAlterado={() => void carregarFilmes()}
        />
      )}
    </section>
  );
}

export default FilmesPage;
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import api from "../services/api";
import type { Avaliacao } from "../types/avaliacao";
import type { Filme } from "../types/filme";

import AvaliacaoForm from "../components/AvaliacaoForm";
import AvaliacaoList from "../components/AvaliacaoList";

function AvaliacoesPage() {
  // RECEBER O ID DO FILME PELA URL
  const [searchParams, setSearchParams] = useSearchParams();
  const idNaUrl = searchParams.get("filmeId");
  const filmeId = idNaUrl && /^\d+$/.test(idNaUrl) ? Number(idNaUrl) : null;

  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [editando, setEditando] = useState<Avaliacao | null>(null);

  const [carregandoFilmes, setCarregandoFilmes] = useState(true);
  const [carregando, setCarregando] = useState(false);
  const [erroFilmes, setErroFilmes] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const [versaoLista, setVersaoLista] = useState(0);
  const [versaoForm, setVersaoForm] = useState(0);

  // CARREGAR OS FILMES DO USUÁRIO (para o select)
  useEffect(() => {
    async function carregarFilmes() {
      try {
        const resposta = await api.get<Filme[]>("/filmes");
        setFilmes(resposta.data);
        setErroFilmes(null);
      } catch (error) {
        console.error("Erro ao buscar filmes:", error);
        setErroFilmes("Não foi possível carregar os filmes.");
      } finally {
        setCarregandoFilmes(false);
      }
    }

    void carregarFilmes();
  }, []);

  // CARREGAR AS AVALIAÇÕES DO FILME SELECIONADO
  useEffect(() => {
    let ativo = true;

    if (filmeId === null) {
      setAvaliacoes([]);
      setErro(null);
      setCarregando(false);
      return;
    }

    async function carregarAvaliacoes() {
      setCarregando(true);

      try {
        const resposta = await api.get<Avaliacao[]>("/avaliacoes", {
          params: { filmeId },
        });

        if (!ativo) return;

        setAvaliacoes(resposta.data);
        setErro(null);
      } catch (error) {
        console.error("Erro ao buscar avaliações:", error);

        if (ativo) {
          setAvaliacoes([]);
          setErro("Não foi possível carregar as avaliações deste filme.");
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    void carregarAvaliacoes();

    return () => {
      ativo = false;
    };
  }, [filmeId, versaoLista]);

  // SELECIONAR FILME E ATUALIZAR A URL
  function selecionarFilme(valor: string) {
    setSearchParams(valor === "" ? {} : { filmeId: valor });
    setEditando(null);
    setVersaoForm((anterior) => anterior + 1);
  }

  // EXCLUIR AVALIAÇÃO
  async function excluirAvaliacao(id: number) {
    if (!window.confirm("Excluir esta avaliação?")) {
      return;
    }

    try {
      await api.delete(`/avaliacoes/${id}`);

      if (editando?.id === id) {
        setEditando(null);
        setVersaoForm((anterior) => anterior + 1);
      }

      setVersaoLista((anterior) => anterior + 1);
    } catch (error) {
      console.error("Erro ao excluir avaliação:", error);
      alert("Erro ao excluir a avaliação.");
    }
  }

  // ATUALIZAR APÓS SALVAR
  function avaliacaoSalva() {
    setEditando(null);
    setVersaoForm((anterior) => anterior + 1);
    setVersaoLista((anterior) => anterior + 1);
  }

  // MÉDIA DAS NOTAS DO FILME
  const media =
    avaliacoes.length > 0
      ? (
          avaliacoes.reduce((soma, avaliacao) => soma + avaliacao.nota, 0) /
          avaliacoes.length
        )
          .toFixed(1)
          .replace(".", ",")
      : null;

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Avaliações</h1>

      {carregandoFilmes ? (
        <p className="text-gray-600">Carregando filmes...</p>
      ) : erroFilmes ? (
        <p className="text-red-600">{erroFilmes}</p>
      ) : filmes.length === 0 ? (
        <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
          Você ainda não tem filmes.{" "}
          <Link to="/filmes" className="text-blue-600 hover:underline">
            Cadastre um filme
          </Link>{" "}
          para poder avaliá-lo.
        </p>
      ) : (
        <>
          {/* SELECIONAR O FILME */}
          <div className="mb-6 rounded-lg bg-white p-4 shadow">
            <label
              htmlFor="filmeAvaliacoes"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Filme
            </label>

            <select
              id="filmeAvaliacoes"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              value={filmeId ?? ""}
              onChange={(e) => selecionarFilme(e.target.value)}
            >
              <option value="">Selecione um filme...</option>

              {filmes.map((filme) => (
                <option key={filme.id} value={filme.id}>
                  {filme.titulo}
                </option>
              ))}
            </select>

            {media !== null && (
              <p className="mt-3 text-gray-700">
                Média das notas: <strong>{media}</strong> (
                {avaliacoes.length}{" "}
                {avaliacoes.length === 1 ? "avaliação" : "avaliações"})
              </p>
            )}
          </div>

          {/* FORMULÁRIO E LISTA */}
          {filmeId !== null && (
            <>
              <AvaliacaoForm
                key={`${editando?.id ?? "novo"}-${versaoForm}`}
                filmeId={filmeId}
                avaliacaoEditando={editando}
                onAvaliacaoSalva={avaliacaoSalva}
              />

              {carregando ? (
                <p className="text-gray-600">Carregando avaliações...</p>
              ) : erro ? (
                <p className="text-red-600">{erro}</p>
              ) : (
                <AvaliacaoList
                  avaliacoes={avaliacoes}
                  onEditar={setEditando}
                  onExcluir={excluirAvaliacao}
                />
              )}
            </>
          )}
        </>
      )}
    </section>
  );
}

export default AvaliacoesPage;
import { useCallback, useEffect, useState } from "react";

import api from "../services/api";
import { mensagemDeErro } from "../services/erro";
import type { Avaliacao } from "../types/avaliacao";
import type { Filme } from "../types/filme";

import AvaliacaoForm from "./AvaliacaoForm";
import AvaliacaoList from "./AvaliacaoList";
import Botao from "./Botao";
import Modal from "./Modal";

interface AvaliacoesModalProps {
  filme: Filme;
  onFechar: () => void;
  // AVISA A PÁGINA QUANDO UMA AVALIAÇÃO MUDA (para atualizar o selo da nota)
  onAlterado: () => void;
}

function AvaliacoesModal({ filme, onFechar, onAlterado }: AvaliacoesModalProps) {
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>([]);
  const [editando, setEditando] = useState<Avaliacao | null>(null);
  const [formAberto, setFormAberto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // BUSCAR AS AVALIAÇÕES DO FILME
  const carregarAvaliacoes = useCallback(async () => {
    try {
      const resposta = await api.get<Avaliacao[]>("/avaliacoes", {
        params: { filmeId: filme.id },
      });
      setAvaliacoes(resposta.data);
      setErro(null);
    } catch (error) {
      console.error("Erro ao buscar avaliações:", error);
      setErro("Não foi possível carregar as avaliações deste filme.");
    } finally {
      setCarregando(false);
    }
  }, [filme.id]);

  useEffect(() => {
    void carregarAvaliacoes();
  }, [carregarAvaliacoes]);

  // ABRIR E FECHAR O FORMULÁRIO
  function novaAvaliacao() {
    setEditando(null);
    setFormAberto(true);
  }

  function editarAvaliacao(avaliacao: Avaliacao) {
    setEditando(avaliacao);
    setFormAberto(true);
  }

  function cancelarFormulario() {
    setEditando(null);
    setFormAberto(false);
  }

  // EXCLUIR AVALIAÇÃO
  async function excluirAvaliacao(id: number) {
    if (!window.confirm("Excluir esta avaliação?")) {
      return;
    }

    try {
      await api.delete(`/avaliacoes/${id}`);

      if (editando?.id === id) {
        cancelarFormulario();
      }

      await carregarAvaliacoes();
      onAlterado();
    } catch (error) {
      console.error("Erro ao excluir avaliação:", error);
      alert(mensagemDeErro(error, "Erro ao excluir a avaliação."));
    }
  }

  // ATUALIZAR APÓS SALVAR
  function avaliacaoSalva() {
    cancelarFormulario();
    void carregarAvaliacoes();
    onAlterado();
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
    <Modal titulo={`Avaliações de ${filme.titulo}`} onFechar={onFechar}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-gray-700">
          {carregando || erro ? null : media !== null ? (
            <>
              Média das notas: <strong>{media}</strong> ({avaliacoes.length}{" "}
              {avaliacoes.length === 1 ? "avaliação" : "avaliações"})
            </>
          ) : (
            "Você ainda não avaliou este filme."
          )}
        </p>

        {!formAberto && <Botao onClick={novaAvaliacao}>Nova avaliação</Botao>}
      </div>

      {formAberto && (
        <div className="mb-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {editando ? "Editar avaliação" : "Nova avaliação"}
            </h3>

            <Botao type="button" variante="neutro" onClick={cancelarFormulario}>
              Cancelar
            </Botao>
          </div>

          <AvaliacaoForm
            key={editando?.id ?? "nova"}
            filmeId={filme.id}
            avaliacaoEditando={editando}
            onAvaliacaoSalva={avaliacaoSalva}
          />
        </div>
      )}

      {carregando ? (
        <p className="text-gray-600">Carregando avaliações...</p>
      ) : erro ? (
        <p className="text-red-600">{erro}</p>
      ) : (
        <AvaliacaoList
          avaliacoes={avaliacoes}
          onEditar={editarAvaliacao}
          onExcluir={excluirAvaliacao}
        />
      )}
    </Modal>
  );
}

export default AvaliacoesModal;
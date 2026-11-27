import type { Avaliacao } from "../types/avaliacao";
import AvaliacaoItem from "./AvaliacaoItem";
import Botao from "./Botao";

interface AvaliacaoListProps {
  avaliacoes: Avaliacao[];
  onEditar: (avaliacao: Avaliacao) => void;
  onExcluir: (id: number) => void;
}

function AvaliacaoList({
  avaliacoes,
  onEditar,
  onExcluir,
}: AvaliacaoListProps) {
  if (avaliacoes.length === 0) {
    return (
      <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
        Nenhuma avaliação para este filme ainda.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {avaliacoes.map((avaliacao) => (
        <li
          key={avaliacao.id}
          className="flex flex-wrap items-center justify-between gap-2 p-4"
        >
          <AvaliacaoItem avaliacao={avaliacao} />

          <div className="flex gap-2">
            <Botao variante="neutro" onClick={() => onEditar(avaliacao)}>
              Editar
            </Botao>

            <Botao variante="perigo" onClick={() => onExcluir(avaliacao.id)}>
              Excluir
            </Botao>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default AvaliacaoList;
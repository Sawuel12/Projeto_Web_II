import type { Avaliacao } from "../types/avaliacao";

interface AvaliacaoItemProps {
  avaliacao: Avaliacao;
}

// 2026-11-20 -> 20/11/2026
function formatarData(data: string) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function corDaNota(nota: number) {
  if (nota >= 7) return "bg-green-100 text-green-700";
  if (nota >= 5) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}

function AvaliacaoItem({ avaliacao }: AvaliacaoItemProps) {
  return (
    <span className="flex flex-col gap-1">
      <span className="flex items-center gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-sm font-bold ${corDaNota(
            avaliacao.nota
          )}`}
        >
          {avaliacao.nota}/10
        </span>

        <span className="text-sm text-gray-500">
          Assistido em {formatarData(avaliacao.dataAssistido)}
        </span>
      </span>

      {avaliacao.opiniao && (
        <span className="whitespace-pre-line text-gray-700">
          {avaliacao.opiniao}
        </span>
      )}
    </span>
  );
}

export default AvaliacaoItem;
import type { Filme } from "../types/filme";

interface FilmeItemProps {
  filme: Filme;
}

// 2026-11-27T00:49:12 -> 27/11/2026
function formatarData(dataHora: string) {
  const [ano, mes, dia] = dataHora.slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

function corDaNota(nota: number) {
  if (nota >= 7) return "bg-green-100 text-green-700";
  if (nota >= 5) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
}

function FilmeItem({ filme }: FilmeItemProps) {
  return (
    <span className="flex flex-col gap-1">
      <span className="flex flex-wrap items-center gap-2">
        <span className="font-medium text-gray-800">{filme.titulo}</span>

        {filme.categoria && (
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {filme.categoria.nome}
          </span>
        )}

        {/* ÚLTIMA NOTA CADASTRADA */}
        {typeof filme.ultimaNota === "number" ? (
          <span
            title="Última nota cadastrada"
            className={`rounded-full px-2 py-0.5 text-xs font-bold ${corDaNota(
              filme.ultimaNota
            )}`}
          >
            {filme.ultimaNota}/10
          </span>
        ) : (
          <span
            title="Este filme ainda não tem nota"
            className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500"
          >
            Sem nota
          </span>
        )}
      </span>

      {filme.descricao && (
        <span className="text-sm text-gray-500">{filme.descricao}</span>
      )}

      {filme.dataModificacao && (
        <span className="text-xs text-gray-400">
          Modificado em {formatarData(filme.dataModificacao)}
        </span>
      )}
    </span>
  );
}

export default FilmeItem;
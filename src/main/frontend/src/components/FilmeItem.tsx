import type { Filme } from "../types/filme";

interface FilmeItemProps {
  filme: Filme;
}

function FilmeItem({ filme }: FilmeItemProps) {
  return (
    <span className="flex flex-col gap-1">
      <span className="flex items-center gap-2">
        <span className="font-medium text-gray-800">{filme.titulo}</span>

        {filme.categoria && (
          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {filme.categoria.nome}
          </span>
        )}
      </span>

      {filme.descricao && (
        <span className="text-sm text-gray-500">{filme.descricao}</span>
      )}
    </span>
  );
}

export default FilmeItem;
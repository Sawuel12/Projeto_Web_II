import type { Categoria } from "../types/categoria";

interface CategoriaItemProps {
  categoria: Categoria;
}

function CategoriaItem({ categoria }: CategoriaItemProps) {
  return (
    <span className="flex items-center gap-2">
      <span className="font-medium text-gray-800">{categoria.nome}</span>

      <span
        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
          categoria.ativa
            ? "bg-green-100 text-green-700"
            : "bg-gray-200 text-gray-600"
        }`}
      >
        {categoria.ativa ? "Ativa" : "Inativa"}
      </span>
    </span>
  );
}

export default CategoriaItem;
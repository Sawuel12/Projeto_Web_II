import { Link } from "react-router-dom";
import type { Categoria } from "../types/categoria";
import CategoriaItem from "./CategoriaItem";
import Botao from "./Botao";

interface CategoriaListProps {
  categorias: Categoria[];
  onEditar: (categoria: Categoria) => void;
  onExcluir: (id: number) => void;
}

function CategoriaList({
  categorias,
  onEditar,
  onExcluir,
}: CategoriaListProps) {
  if (categorias.length === 0) {
    return (
      <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
        Nenhuma categoria cadastrada.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {categorias.map((categoria) => (
        <li
          key={categoria.id}
          className="flex flex-wrap items-center justify-between gap-2 p-4"
        >
          <CategoriaItem categoria={categoria} />

          <div className="flex items-center gap-2">
            <Link
              to={`/categorias/${categoria.id}`}
              className="mr-2 text-sm text-blue-600 hover:underline"
            >
              Detalhes
            </Link>

            <Botao variante="neutro" onClick={() => onEditar(categoria)}>
              Editar
            </Botao>

            <Botao variante="perigo" onClick={() => onExcluir(categoria.id)}>
              Excluir
            </Botao>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default CategoriaList;
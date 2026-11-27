import { Link } from "react-router-dom";

import type { Filme } from "../types/filme";
import FilmeItem from "./FilmeItem";
import Botao from "./Botao";

interface FilmeListProps {
  filmes: Filme[];
  onEditar: (filme: Filme) => void;
  onExcluir: (id: number) => void;
}

function FilmeList({ filmes, onEditar, onExcluir }: FilmeListProps) {
  if (filmes.length === 0) {
    return (
      <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
        Nenhum filme cadastrado ainda.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {filmes.map((filme) => (
        <li
          key={filme.id}
          className="flex flex-wrap items-center justify-between gap-2 p-4"
        >
          <FilmeItem filme={filme} />

          <div className="flex gap-2">
            {/* ABRIR AS AVALIAÇÕES DO FILME */}
            <Link
              to={`/avaliacoes?filmeId=${filme.id}`}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Avaliações
            </Link>

            <Botao variante="neutro" onClick={() => onEditar(filme)}>
              Editar
            </Botao>

            <Botao variante="perigo" onClick={() => onExcluir(filme.id)}>
              Excluir
            </Botao>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default FilmeList;
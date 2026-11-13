import { Link } from "react-router-dom";

import type { Permissao } from "../types/permissoes";
import PermissaoItem from "./PermissaoItem";
import Botao from "./Botao";

interface PermissaoListProps {
  permissoes: Permissao[];
  onEditar: (permissao: Permissao) => void;
  onExcluir: (id: number) => void;
}

function PermissaoList({
  permissoes,
  onEditar,
  onExcluir,
}: PermissaoListProps) {
  if (permissoes.length === 0) {
    return (
      <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
        Nenhuma permissão cadastrada.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {permissoes.map((permissao) => (
        <li
          key={permissao.id}
          className="flex flex-wrap items-center justify-between gap-2 p-4"
        >
          {/* LINK PARA OS DETALHES */}
          <Link
            to={`/permissoes/${permissao.id}`}
            className="text-blue-600 hover:underline"
          >
            <PermissaoItem permissao={permissao} />
          </Link>

          <div className="flex gap-2">
            <Botao variante="neutro" onClick={() => onEditar(permissao)}>
              Editar
            </Botao>

            <Botao variante="perigo" onClick={() => onExcluir(permissao.id)}>
              Excluir
            </Botao>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default PermissaoList;
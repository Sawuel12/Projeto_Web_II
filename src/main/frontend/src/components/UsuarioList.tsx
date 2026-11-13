import { Link } from "react-router-dom";

import type { Usuario } from "../types/usuario";
import UsuarioItem from "./UsuarioItem";
import Botao from "./Botao";

interface UsuarioListProps {
  usuarios: Usuario[];
  onEditar: (usuario: Usuario) => void;
  onExcluir: (id: number) => void;
  onPermissoes: (id: number) => void;
}

function UsuarioList({
  usuarios,
  onEditar,
  onExcluir,
  onPermissoes,
}: UsuarioListProps) {
  if (usuarios.length === 0) {
    return (
      <p className="rounded-lg bg-white p-4 text-gray-600 shadow">
        Nenhum usuário cadastrado.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {usuarios.map((usuario) => (
        <li
          key={usuario.id}
          className="flex flex-wrap items-center justify-between gap-2 p-4"
        >
          {/* LINK PARA OS DETALHES DO USUÁRIO */}
          <Link
            to={`/usuarios/${usuario.id}`}
            className="text-blue-600 hover:underline"
          >
            <UsuarioItem usuario={usuario} />
          </Link>

          <div className="flex gap-2">
            {/* EDITAR USUÁRIO */}
            <Botao variante="neutro" onClick={() => onEditar(usuario)}>
              Editar
            </Botao>

            {/* ABRIR PERMISSÕES DO USUÁRIO */}
            <Botao onClick={() => onPermissoes(usuario.id)}>
              Permissões
            </Botao>

            {/* EXCLUIR USUÁRIO */}
            <Botao variante="perigo" onClick={() => onExcluir(usuario.id)}>
              Excluir
            </Botao>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default UsuarioList;
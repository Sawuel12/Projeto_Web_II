import type { Usuario } from "../types/usuario";

interface UsuarioItemProps {
  usuario: Usuario;
}

function UsuarioItem({ usuario }: UsuarioItemProps) {
  return (
    <span>
      <span className="font-medium">{usuario.nome}</span>{" "}
      <span className="text-gray-500">
        ({usuario.username}) — {usuario.email}
      </span>
    </span>
  );
}

export default UsuarioItem;
import type { Permissao } from "../types/permissoes";

interface PermissaoItemProps {
  permissao: Permissao;
}

function PermissaoItem({ permissao }: PermissaoItemProps) {
  return (
    <span>
      <span className="font-medium">{permissao.nome}</span>{" "}
      <span className="text-gray-500">— {permissao.descricao}</span>
    </span>
  );
}

export default PermissaoItem;
import { Link } from "react-router-dom";
import { obterSessao, temPapel } from "../services/auth";

const botaoLink = "rounded-md px-4 py-2 text-white";

function Home() {
  const sessao = obterSessao();
  const admin = temPapel("ADMIN");

  return (
    <div className="rounded-lg bg-white p-8 text-center shadow">
      <h1 className="mb-2 text-3xl font-bold text-blue-600">
        Meu Catálogo de Filmes
      </h1>

      {sessao && (
        <p className="mb-1 text-lg text-gray-700">Olá, {sessao.nome}!</p>
      )}

      <p className="mb-6 text-gray-600">
        Registre os filmes que você assistiu, dê notas e guarde as suas
        opiniões.
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/filmes"
          className={`${botaoLink} bg-blue-600 hover:bg-blue-700`}
        >
          Meus filmes
        </Link>

        <Link
          to="/avaliacoes"
          className={`${botaoLink} bg-blue-600 hover:bg-blue-700`}
        >
          Avaliações
        </Link>

        <Link
          to="/categorias"
          className={`${botaoLink} bg-gray-600 hover:bg-gray-700`}
        >
          Categorias
        </Link>
      </div>

      {admin && (
        <>
          <p className="mb-3 mt-8 text-sm font-medium uppercase text-gray-500">
            Administração
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/usuarios"
              className={`${botaoLink} bg-gray-600 hover:bg-gray-700`}
            >
              Usuários
            </Link>

            <Link
              to="/permissoes"
              className={`${botaoLink} bg-gray-600 hover:bg-gray-700`}
            >
              Permissões
            </Link>

            <Link
              to="/atribuir-permissoes"
              className={`${botaoLink} bg-gray-600 hover:bg-gray-700`}
            >
              Atribuir Permissões
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
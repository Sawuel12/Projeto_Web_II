import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Botao from "./Botao";
import { obterSessao, sair, temPapel } from "../services/auth";

const link = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? "bg-blue-800 text-white" : "text-blue-100 hover:bg-blue-500"
  }`;

function Layout() {
  const navigate = useNavigate();
  const sessao = obterSessao();
  const admin = temPapel("ADMIN");

  function deslogar() {
    sair();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 shadow">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <span className="mr-4 text-lg font-bold text-white">
            Catálogo de Filmes
          </span>

          <NavLink to="/" end className={link}>
            Home
          </NavLink>

          <NavLink to="/filmes" className={link}>
            Filmes
          </NavLink>

          <NavLink to="/avaliacoes" className={link}>
            Avaliações
          </NavLink>

          {admin && (
            <NavLink to="/usuarios" className={link}>
              Usuários
            </NavLink>
          )}

          <NavLink to="/categorias" className={link}>
            Categorias
          </NavLink>

          {admin && (
            <NavLink to="/permissoes" className={link}>
              Permissões
            </NavLink>
          )}

          {admin && (
            <NavLink to="/atribuir-permissoes" className={link}>
              Atribuir Permissões
            </NavLink>
          )}

          <div className="ml-auto flex items-center gap-3">
            {sessao && (
              <span className="text-sm text-blue-100">
                Olá, {sessao.nome}
              </span>
            )}

            <Botao variante="neutro" onClick={deslogar}>
              Sair
            </Botao>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
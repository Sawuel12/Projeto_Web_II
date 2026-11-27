import { Routes, Route, Outlet, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth";

import LoginPage from "./pages/LoginPages";
import Home from "./pages/Home";
import FilmesPage from "./pages/FilmesPage";
import UsuariosPage from "./pages/UsuariosPage";
import UsuarioDetailPage from "./pages/UsuarioDetailPage";
import UsuarioPermissoesPage from "./pages/UsuarioPermissoesPage";
import PermissoesPage from "./pages/PermissoesPage";
import PermissaoDetailPage from "./pages/PermissaoDetailPage";
import CategoriasPage from "./pages/CategoriasPage";
import CategoriaDetailPage from "./pages/CategoriaDetailPage";

function App() {
  return (
    <Routes>
      {/* LOGIN (pública) */}
      <Route path="/login" element={<LoginPage />} />

      {/* ÁREA LOGADA */}
      <Route
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        {/* PÁGINA INICIAL */}
        <Route path="/" element={<Home />} />

        {/* CATÁLOGO DE FILMES + AVALIAÇÕES NO POP-UP (qualquer usuário logado) */}
        <Route path="/filmes" element={<FilmesPage />} />

        {/* ROTA ANTIGA: as avaliações agora ficam dentro do catálogo */}
        <Route
          path="/avaliacoes"
          element={<Navigate to="/filmes" replace />}
        />

        {/* CATEGORIAS (qualquer usuário logado) */}
        <Route path="/categorias" element={<CategoriasPage />} />
        <Route path="/categorias/:id" element={<CategoriaDetailPage />} />

        {/* SOMENTE ADMIN */}
        <Route
          element={
            <RequireAuth papel="ADMIN">
              <Outlet />
            </RequireAuth>
          }
        >
          {/* USUÁRIOS */}
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/usuarios/:id" element={<UsuarioDetailPage />} />

          {/* PERMISSÕES */}
          <Route path="/permissoes" element={<PermissoesPage />} />
          <Route path="/permissoes/:id" element={<PermissaoDetailPage />} />

          {/* ATRIBUIR PERMISSÕES A USUÁRIOS */}
          <Route
            path="/atribuir-permissoes"
            element={<UsuarioPermissoesPage />}
          />
        </Route>

        {/* PÁGINA NÃO ENCONTRADA */}
        <Route
          path="*"
          element={
            <h1 className="text-2xl font-bold text-gray-800">
              Página não encontrada
            </h1>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
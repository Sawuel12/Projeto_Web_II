import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import type { Categoria } from "../types/categoria";
import Botao from "../components/Botao";

function CategoriaDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarCategoria() {
      try {
        const resposta = await api.get<Categoria>(`/categorias/${id}`);
        setCategoria(resposta.data);
      } catch (error) {
        console.error("Erro ao buscar categoria:", error);
        setErro("Não foi possível carregar os dados da categoria.");
      } finally {
        setCarregando(false);
      }
    }

    if (id) {
      void carregarCategoria();
    } else {
      setErro("Identificador da categoria não informado.");
      setCarregando(false);
    }
  }, [id]);

  if (carregando) {
    return <p className="text-gray-600">Carregando categoria...</p>;
  }

  if (erro || !categoria) {
    return (
      <div className="max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-gray-800">
          Detalhes da categoria
        </h1>

        <p className="mb-4 text-red-600">
          {erro ?? "Categoria não encontrada."}
        </p>

        <Botao variante="neutro" onClick={() => navigate("/categorias")}>
          Voltar
        </Botao>
      </div>
    );
  }

  return (
    <div className="max-w-md rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">
        {categoria.nome}
      </h1>

      <p className="text-gray-700">
        <strong>ID:</strong> {categoria.id}
      </p>

      <p className="text-gray-700">
        <strong>Nome:</strong> {categoria.nome}
      </p>

      <p className="mb-4 text-gray-700">
        <strong>Situação:</strong> {categoria.ativa ? "Ativa" : "Inativa"}
      </p>

      <Botao variante="neutro" onClick={() => navigate("/categorias")}>
        Voltar para categorias
      </Botao>
    </div>
  );
}

export default CategoriaDetailPage;
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import type { Permissao } from "../types/permissoes";
import Botao from "../components/Botao";

function PermissaoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [permissao, setPermissao] = useState<Permissao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregarPermissao() {
      try {
        const resposta = await api.get<Permissao>(`/permissoes/${id}`);
        setPermissao(resposta.data);
      } catch (error) {
        console.error("Erro ao buscar permissão:", error);
        setErro("Não foi possível carregar os dados da permissão.");
      } finally {
        setCarregando(false);
      }
    }

    if (id) {
      carregarPermissao();
    } else {
      setErro("Identificador da permissão não informado.");
      setCarregando(false);
    }
  }, [id]);

  if (carregando) {
    return <p className="text-gray-600">Carregando permissão...</p>;
  }

  if (erro || !permissao) {
    return (
      <div className="max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-gray-800">
          Detalhes da permissão
        </h1>

        <p className="mb-4 text-red-600">
          {erro ?? "Permissão não encontrada."}
        </p>

        <Botao variante="neutro" onClick={() => navigate("/permissoes")}>
          Voltar
        </Botao>
      </div>
    );
  }

  return (
    <div className="max-w-md rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">
        {permissao.nome}
      </h1>

      <p className="text-gray-700">
        <strong>ID:</strong> {permissao.id}
      </p>

      <p className="text-gray-700">
        <strong>Nome:</strong> {permissao.nome}
      </p>

      <p className="mb-4 text-gray-700">
        <strong>Descrição:</strong> {permissao.descricao || "Sem descrição"}
      </p>

      <Botao variante="neutro" onClick={() => navigate("/permissoes")}>
        Voltar para permissões
      </Botao>
    </div>
  );
}

export default PermissaoDetailPage;
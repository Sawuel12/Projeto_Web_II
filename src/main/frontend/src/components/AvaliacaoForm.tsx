import axios from "axios";
import { type FormEvent, useState } from "react";
import api from "../services/api";
import type { Avaliacao } from "../types/avaliacao";
import Botao from "./Botao";

interface AvaliacaoFormProps {
  filmeId: number;
  avaliacaoEditando?: Avaliacao | null;
  onAvaliacaoSalva: () => void;
}

const campo =
  "rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

// DATA DE HOJE NO FORMATO aaaa-mm-dd (usando o dia do computador)
function hoje() {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");

  return `${agora.getFullYear()}-${mes}-${dia}`;
}

// MENSAGEM QUE O BACK-END MANDOU (ou uma mensagem padrão)
function mensagemDeErro(error: unknown) {
  if (axios.isAxiosError<{ detail?: string; message?: string }>(error)) {
    const dados = error.response?.data;

    if (dados?.detail) return dados.detail;
    if (dados?.message) return dados.message;
  }

  return "Erro ao salvar a avaliação.";
}

function AvaliacaoForm({
  filmeId,
  avaliacaoEditando,
  onAvaliacaoSalva,
}: AvaliacaoFormProps) {
  const [nota, setNota] = useState(
    avaliacaoEditando ? String(avaliacaoEditando.nota) : ""
  );
  const [data, setData] = useState(avaliacaoEditando?.dataAssistido ?? hoje());
  const [opiniao, setOpiniao] = useState(avaliacaoEditando?.opiniao ?? "");

  // CADASTRAR OU EDITAR AVALIAÇÃO
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const dados = {
      filmeId,
      nota: Number(nota),
      opiniao,
      dataAssistido: data === "" ? null : data,
    };

    try {
      if (avaliacaoEditando) {
        await api.put(`/avaliacoes/${avaliacaoEditando.id}`, dados);
      } else {
        await api.post("/avaliacoes", dados);
      }

      onAvaliacaoSalva();
    } catch (error) {
      console.error("Erro ao salvar avaliação:", error);
      alert(mensagemDeErro(error));
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 grid gap-3 rounded-lg bg-white p-4 shadow md:grid-cols-2"
    >
      <input
        className={campo}
        type="number"
        min={0}
        max={10}
        step={1}
        value={nota}
        onChange={(e) => setNota(e.target.value)}
        placeholder="Nota (0 a 10)"
        required
      />

      <input
        className={campo}
        type="date"
        max={hoje()}
        value={data}
        onChange={(e) => setData(e.target.value)}
      />

      <textarea
        className={`${campo} md:col-span-2`}
        value={opiniao}
        onChange={(e) => setOpiniao(e.target.value)}
        placeholder="Sua opinião sobre o filme (opcional)"
        rows={3}
        maxLength={2000}
      />

      <Botao type="submit" className="md:col-span-2 md:justify-self-start">
        {avaliacaoEditando ? "Salvar alterações" : "Cadastrar avaliação"}
      </Botao>
    </form>
  );
}

export default AvaliacaoForm;
import axios from "axios";

// MENSAGEM QUE O BACK-END MANDOU (ou a mensagem padrão informada)
export function mensagemDeErro(error: unknown, padrao: string) {
  if (axios.isAxiosError<{ detail?: string; message?: string }>(error)) {
    const dados = error.response?.data;

    if (dados?.detail) return dados.detail;
    if (dados?.message) return dados.message;
  }

  return padrao;
}
export interface Avaliacao {
  id: number;
  nota: number;
  opiniao: string | null;
  dataAssistido: string;
  filmeId: number;
}
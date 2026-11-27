import type { Categoria } from "./categoria";

export interface Filme {
  id: number;
  titulo: string;
  descricao: string | null;
  categoria: Categoria | null;
  dataModificacao: string | null;
  ultimaNota: number | null;
}

export type OrdemFilmes = "recentes" | "antigos" | "titulo" | "nota";

export interface FiltrosFilme {
  // "" = todos os gêneros, "sem" = filmes sem gênero, ou o id da categoria
  categoriaId: string;
  // datas no formato aaaa-mm-dd ("" = sem limite)
  de: string;
  ate: string;
  // "" = qualquer nota, ou a nota mínima ("5" a "10")
  notaMinima: string;
  ordem: OrdemFilmes;
}
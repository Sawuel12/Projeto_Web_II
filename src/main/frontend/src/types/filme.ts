import type { Categoria } from "./categoria";

export interface Filme {
  id: number;
  titulo: string;
  descricao: string | null;
  categoria: Categoria | null;
}
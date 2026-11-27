import type { Categoria } from "../types/categoria";
import type { FiltrosFilme, OrdemFilmes } from "../types/filme";
import Botao from "./Botao";

interface FilmeFiltrosProps {
  filtros: FiltrosFilme;
  generos: Categoria[];
  temFilmeSemGenero: boolean;
  onChange: (filtros: FiltrosFilme) => void;
  onLimpar: () => void;
}

const campo =
  "w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none";

const rotulo = "mb-1 block text-sm font-medium text-gray-700";

const notasMinimas = [5, 6, 7, 8, 9, 10];

function FilmeFiltros({
  filtros,
  generos,
  temFilmeSemGenero,
  onChange,
  onLimpar,
}: FilmeFiltrosProps) {
  return (
    <div className="mb-4 grid gap-3 rounded-lg bg-white p-4 shadow sm:grid-cols-2">
      {/* GÊNERO */}
      <div>
        <label htmlFor="filtroGenero" className={rotulo}>
          Gênero
        </label>

        <select
          id="filtroGenero"
          className={campo}
          value={filtros.categoriaId}
          onChange={(e) => onChange({ ...filtros, categoriaId: e.target.value })}
        >
          <option value="">Todos os gêneros</option>

          {generos.map((genero) => (
            <option key={genero.id} value={genero.id}>
              {genero.nome}
            </option>
          ))}

          {temFilmeSemGenero && <option value="sem">Sem gênero</option>}
        </select>
      </div>

      {/* MODIFICADO A PARTIR DE */}
      <div>
        <label htmlFor="filtroDe" className={rotulo}>
          Modificado de
        </label>

        <input
          id="filtroDe"
          type="date"
          className={campo}
          value={filtros.de}
          max={filtros.ate || undefined}
          onChange={(e) => onChange({ ...filtros, de: e.target.value })}
        />
      </div>

      {/* MODIFICADO ATÉ */}
      <div>
        <label htmlFor="filtroAte" className={rotulo}>
          até
        </label>

        <input
          id="filtroAte"
          type="date"
          className={campo}
          value={filtros.ate}
          min={filtros.de || undefined}
          onChange={(e) => onChange({ ...filtros, ate: e.target.value })}
        />
      </div>

      {/* NOTA MÍNIMA (considera a última nota cadastrada) */}
      <div>
        <label htmlFor="filtroNota" className={rotulo}>
          Nota mínima
        </label>

        <select
          id="filtroNota"
          className={campo}
          value={filtros.notaMinima}
          onChange={(e) => onChange({ ...filtros, notaMinima: e.target.value })}
        >
          <option value="">Qualquer nota</option>

          {notasMinimas.map((nota) => (
            <option key={nota} value={nota}>
              {nota === 10 ? "Somente 10" : `${nota} ou mais`}
            </option>
          ))}
        </select>
      </div>

      {/* ORDENAÇÃO */}
      <div>
        <label htmlFor="filtroOrdem" className={rotulo}>
          Ordenar por
        </label>

        <select
          id="filtroOrdem"
          className={campo}
          value={filtros.ordem}
          onChange={(e) =>
            onChange({ ...filtros, ordem: e.target.value as OrdemFilmes })
          }
        >
          <option value="recentes">Modificados recentemente</option>
          <option value="antigos">Modificados há mais tempo</option>
          <option value="nota">Melhor nota</option>
          <option value="titulo">Título (A-Z)</option>
        </select>
      </div>

      {/* BOTÃO SOZINHO NA ÚLTIMA LINHA, COLADO NA MARGEM ESQUERDA */}
      <div className="sm:col-span-2">
        <Botao type="button" variante="neutro" onClick={onLimpar}>
          Limpar filtros
        </Botao>
      </div>
    </div>
  );
}

export default FilmeFiltros;
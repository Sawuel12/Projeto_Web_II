const TOKEN = "token";
const USUARIO = "usuario";

export interface Sessao {
  token: string;
  nome: string;
  permissoes: string[];
}

export function salvarSessao(sessao: Sessao) {
  localStorage.setItem(TOKEN, sessao.token);
  localStorage.setItem(USUARIO, JSON.stringify(sessao));
}

export function obterToken() {
  return localStorage.getItem(TOKEN);
}

export function obterSessao(): Sessao | null {
  const dados = localStorage.getItem(USUARIO);

  if (!dados) return null;

  try {
    return JSON.parse(dados) as Sessao;
  } catch {
    return null;
  }
}

export function temPapel(papel: string) {
  const sessao = obterSessao();
  return sessao ? sessao.permissoes.includes(papel) : false;
}

export function sair() {
  localStorage.removeItem(TOKEN);
  localStorage.removeItem(USUARIO);
}
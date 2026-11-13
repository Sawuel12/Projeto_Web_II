package br.ueg.trindade.projeto_web2_fullstack.model;

import java.util.List;

public record LoginResposta(String token, String nome, List<String> permissoes) {
}
package br.ueg.trindade.projeto_web2_fullstack.model;

public record FilmeRequest(
    String titulo,
    String descricao,
    Long categoriaId,
    Integer nota,
    String opiniao
) {
}
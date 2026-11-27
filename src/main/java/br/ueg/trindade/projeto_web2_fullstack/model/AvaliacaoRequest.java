package br.ueg.trindade.projeto_web2_fullstack.model;

import java.time.LocalDate;

public record AvaliacaoRequest(
    Long filmeId,
    Integer nota,
    String opiniao,
    LocalDate dataAssistido
) {
}
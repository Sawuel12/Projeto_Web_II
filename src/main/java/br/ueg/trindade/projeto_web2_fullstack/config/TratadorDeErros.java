package br.ueg.trindade.projeto_web2_fullstack.config;

import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class TratadorDeErros {

    // REGISTRO EM USO POR OUTROS CADASTROS (ex.: excluir categoria com filmes)
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> integridade(
        DataIntegrityViolationException e
    ) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(
            Map.of(
                "message",
                "Não foi possível concluir: este registro está sendo usado em outros cadastros."
            )
        );
    }
}
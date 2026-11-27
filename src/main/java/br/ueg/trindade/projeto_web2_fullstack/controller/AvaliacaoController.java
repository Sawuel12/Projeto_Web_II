package br.ueg.trindade.projeto_web2_fullstack.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.projeto_web2_fullstack.model.Avaliacao;
import br.ueg.trindade.projeto_web2_fullstack.model.AvaliacaoRequest;
import br.ueg.trindade.projeto_web2_fullstack.service.AvaliacaoService;

@RestController
@RequestMapping("/api/avaliacoes")
@CrossOrigin(origins = "http://localhost:5173")
public class AvaliacaoController {

    private final AvaliacaoService avaliacaoService;

    public AvaliacaoController(AvaliacaoService avaliacaoService) {
        this.avaliacaoService = avaliacaoService;
    }

    @GetMapping
    public List<Avaliacao> listarPorFilme(
        @RequestParam Long filmeId,
        Authentication authentication
    ) {
        return avaliacaoService.listarPorFilme(
            filmeId, authentication.getName()
        );
    }

    @PostMapping
    public Avaliacao cadastrar(
        @RequestBody AvaliacaoRequest dados,
        Authentication authentication
    ) {
        return avaliacaoService.cadastrar(dados, authentication.getName());
    }

    @GetMapping("/{id}")
    public Avaliacao buscarPorId(
        @PathVariable Long id,
        Authentication authentication
    ) {
        return avaliacaoService.buscarPorId(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public Avaliacao atualizar(
        @PathVariable Long id,
        @RequestBody AvaliacaoRequest dados,
        Authentication authentication
    ) {
        return avaliacaoService.atualizar(
            id, dados, authentication.getName()
        );
    }

    @DeleteMapping("/{id}")
    public void excluir(
        @PathVariable Long id,
        Authentication authentication
    ) {
        avaliacaoService.excluir(id, authentication.getName());
    }
}
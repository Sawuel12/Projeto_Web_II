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
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.projeto_web2_fullstack.model.Filme;
import br.ueg.trindade.projeto_web2_fullstack.model.FilmeRequest;
import br.ueg.trindade.projeto_web2_fullstack.service.FilmeService;

@RestController
@RequestMapping("/api/filmes")
@CrossOrigin(origins = "http://localhost:5173")
public class FilmeController {

    private final FilmeService filmeService;

    public FilmeController(FilmeService filmeService) {
        this.filmeService = filmeService;
    }

    @GetMapping
    public List<Filme> listar(Authentication authentication) {
        return filmeService.listar(authentication.getName());
    }

    @PostMapping
    public Filme cadastrar(
        @RequestBody FilmeRequest dados,
        Authentication authentication
    ) {
        return filmeService.cadastrar(dados, authentication.getName());
    }

    @GetMapping("/{id}")
    public Filme buscarPorId(
        @PathVariable Long id,
        Authentication authentication
    ) {
        return filmeService.buscarPorId(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public Filme atualizar(
        @PathVariable Long id,
        @RequestBody FilmeRequest dados,
        Authentication authentication
    ) {
        return filmeService.atualizar(id, dados, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public void excluir(
        @PathVariable Long id,
        Authentication authentication
    ) {
        filmeService.excluir(id, authentication.getName());
    }
}
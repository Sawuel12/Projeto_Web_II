package br.ueg.trindade.projeto_web2_fullstack.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.projeto_web2_fullstack.model.Usuarios;
import br.ueg.trindade.projeto_web2_fullstack.service.UsuarioService;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
@PreAuthorize("hasRole('ADMIN')")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    public List<Usuarios> listar() {
        return usuarioService.listarTodos();
    }

    @PostMapping
    public Usuarios cadastrar(@RequestBody Usuarios usuario) {
        return usuarioService.cadastrar(usuario);
    }

    @GetMapping("/{id}")
    public Usuarios buscarPorId(@PathVariable Long id) {
        return usuarioService.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public Usuarios atualizar(
        @PathVariable Long id,
        @RequestBody Usuarios usuarioAtualizado
    ) {
        return usuarioService.atualizar(id, usuarioAtualizado);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        usuarioService.excluir(id);
    }

    // ---------------- PERMISSÕES DO USUÁRIO ----------------

    // Consultar as permissões de um usuário
    @GetMapping("/{id}/permissoes")
    public Usuarios getPermissoes(@PathVariable Long id) {
        return usuarioService.buscarPorId(id);
    }

    // Atribuir permissões a um usuário
    @PutMapping("/{id}/permissoes")
    public Usuarios atribuirPermissoes(
        @PathVariable Long id,
        @RequestBody List<Long> idsPermissoes
    ) {
        return usuarioService.atribuirPermissoes(id, idsPermissoes);
    }
}
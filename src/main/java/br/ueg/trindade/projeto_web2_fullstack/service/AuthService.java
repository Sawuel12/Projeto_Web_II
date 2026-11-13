package br.ueg.trindade.projeto_web2_fullstack.service;

import java.util.List;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.projeto_web2_fullstack.model.LoginResposta;
import br.ueg.trindade.projeto_web2_fullstack.model.Permissao;
import br.ueg.trindade.projeto_web2_fullstack.model.Usuarios;
import br.ueg.trindade.projeto_web2_fullstack.repository.UsuarioRepository;
import br.ueg.trindade.projeto_web2_fullstack.security.JwtUtil;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(
        UsuarioRepository usuarioRepository,
        PasswordEncoder passwordEncoder,
        JwtUtil jwtUtil
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @Transactional(readOnly = true)
    public LoginResposta login(String username, String senha) {

        if (username == null || senha == null) {
            throw new BadCredentialsException("Credenciais inválidas");
        }

        Usuarios usuario = usuarioRepository.findByUsername(username)
            .orElseThrow(() ->
                new BadCredentialsException("Credenciais inválidas")
            );

        if (!passwordEncoder.matches(senha, usuario.getSenha())) {
            throw new BadCredentialsException("Credenciais inválidas");
        }

        List<String> permissoes = usuario.getPermissoes().stream()
            .map(Permissao::getNome)
            .toList();

        return new LoginResposta(
            jwtUtil.gerarToken(usuario),
            usuario.getNome(),
            permissoes
        );
    }
}
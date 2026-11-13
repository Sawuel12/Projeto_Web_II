package br.ueg.trindade.projeto_web2_fullstack.config;

import java.util.HashSet;
import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import br.ueg.trindade.projeto_web2_fullstack.model.Permissao;
import br.ueg.trindade.projeto_web2_fullstack.model.Usuarios;
import br.ueg.trindade.projeto_web2_fullstack.repository.PermissaoRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.UsuarioRepository;

@Configuration
public class ConfiguracaoInicial {

    @Bean
    CommandLineRunner carregarDados(
        UsuarioRepository usuarios,
        PermissaoRepository permissoes,
        PasswordEncoder encoder
    ) {
        return args -> {

            // Já foi carregado antes: não faz nada
            if (usuarios.findByUsername("admin").isPresent()) {
                return;
            }

            Permissao admin = permissoes.findByNome("ADMIN")
                .orElseGet(() -> permissoes.save(
                    new Permissao(null, "ADMIN", "Acesso total")
                ));

            Permissao user = permissoes.findByNome("USER")
                .orElseGet(() -> permissoes.save(
                    new Permissao(null, "USER", "Acesso comum")
                ));

            Usuarios u1 = new Usuarios(
                "Admin", "admin", encoder.encode("admin123"), "admin@ueg.br"
            );
            u1.setPermissoes(new HashSet<>(Set.of(admin, user)));
            usuarios.save(u1);

            if (usuarios.findByUsername("joao").isEmpty()) {
                Usuarios u2 = new Usuarios(
                    "João", "joao", encoder.encode("joao123"), "joao@ueg.br"
                );
                u2.setPermissoes(new HashSet<>(Set.of(user)));
                usuarios.save(u2);
            }
        };
    }
}
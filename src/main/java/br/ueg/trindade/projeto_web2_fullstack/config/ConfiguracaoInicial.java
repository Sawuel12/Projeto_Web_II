package br.ueg.trindade.projeto_web2_fullstack.config;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import br.ueg.trindade.projeto_web2_fullstack.model.Avaliacao;
import br.ueg.trindade.projeto_web2_fullstack.model.Categoria;
import br.ueg.trindade.projeto_web2_fullstack.model.Filme;
import br.ueg.trindade.projeto_web2_fullstack.model.Permissao;
import br.ueg.trindade.projeto_web2_fullstack.model.Usuarios;
import br.ueg.trindade.projeto_web2_fullstack.repository.AvaliacaoRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.CategoriaRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.FilmeRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.PermissaoRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.UsuarioRepository;

@Configuration
public class ConfiguracaoInicial {

    @Bean
    CommandLineRunner carregarDados(
        UsuarioRepository usuarios,
        PermissaoRepository permissoes,
        CategoriaRepository categorias,
        FilmeRepository filmes,
        AvaliacaoRepository avaliacoes,
        PasswordEncoder encoder
    ) {
        return args -> {
            carregarUsuarios(usuarios, permissoes, encoder);
            carregarExemplos(usuarios, categorias, filmes, avaliacoes);

            // Filmes antigos (sem data de modificação) recebem a data de agora
            filmes.preencherDatasVazias(LocalDateTime.now());
        };
    }

    // USUÁRIOS E PERMISSÕES INICIAIS
    private void carregarUsuarios(
        UsuarioRepository usuarios,
        PermissaoRepository permissoes,
        PasswordEncoder encoder
    ) {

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
    }

    // CATEGORIAS, FILMES E AVALIAÇÕES DE EXEMPLO
    private void carregarExemplos(
        UsuarioRepository usuarios,
        CategoriaRepository categorias,
        FilmeRepository filmes,
        AvaliacaoRepository avaliacoes
    ) {

        // Só carrega se o banco ainda não tem categorias nem filmes
        if (categorias.count() > 0 || filmes.count() > 0) {
            return;
        }

        Usuarios joao = usuarios.findByUsername("joao").orElse(null);
        Usuarios admin = usuarios.findByUsername("admin").orElse(null);

        if (joao == null || admin == null) {
            return;
        }

        Categoria ficcao = categorias.save(
            new Categoria(null, "Ficção científica", true)
        );
        Categoria drama = categorias.save(new Categoria(null, "Drama", true));
        categorias.save(new Categoria(null, "Comédia", true));
        Categoria terror = categorias.save(new Categoria(null, "Terror", true));
        categorias.save(new Categoria(null, "Ação", true));

        LocalDate hoje = LocalDate.now();

        // FILMES DO JOÃO
        Filme interestelar = novoFilme(
            filmes, joao, "Interestelar",
            "Exploradores viajam por um buraco de minhoca em busca de um novo lar para a humanidade.",
            ficcao
        );
        novaAvaliacao(
            avaliacoes, interestelar, 10,
            "Trilha sonora e emoção do começo ao fim.",
            hoje.minusDays(40)
        );
        novaAvaliacao(
            avaliacoes, interestelar, 9,
            "Revi com calma e percebi detalhes novos.",
            hoje.minusDays(5)
        );

        Filme parasita = novoFilme(
            filmes, joao, "Parasita",
            "Uma família pobre se infiltra na casa de uma família rica.",
            drama
        );
        novaAvaliacao(
            avaliacoes, parasita, 9,
            "Roteiro muito bem amarrado e cheio de reviravoltas.",
            hoje.minusDays(18)
        );

        Filme hereditario = novoFilme(
            filmes, joao, "Hereditário",
            "Após a morte da avó, uma família começa a ser perseguida por segredos sombrios.",
            terror
        );
        novaAvaliacao(
            avaliacoes, hereditario, 6,
            "Atmosfera pesada, mas o final não me convenceu.",
            hoje.minusDays(9)
        );

        // FILME DO ADMIN
        Filme matrix = novoFilme(
            filmes, admin, "Matrix",
            "Um hacker descobre que a realidade é uma simulação.",
            ficcao
        );
        novaAvaliacao(
            avaliacoes, matrix, 9,
            "Clássico que continua atual.",
            hoje.minusDays(3)
        );
    }

    private Filme novoFilme(
        FilmeRepository filmes,
        Usuarios dono,
        String titulo,
        String descricao,
        Categoria categoria
    ) {
        Filme filme = new Filme();
        filme.setDono(dono);
        filme.setTitulo(titulo);
        filme.setDescricao(descricao);
        filme.setCategoria(categoria);

        return filmes.save(filme);
    }

    private void novaAvaliacao(
        AvaliacaoRepository avaliacoes,
        Filme filme,
        int nota,
        String opiniao,
        LocalDate data
    ) {
        Avaliacao avaliacao = new Avaliacao();
        avaliacao.setFilme(filme);
        avaliacao.setNota(nota);
        avaliacao.setOpiniao(opiniao);
        avaliacao.setDataAssistido(data);

        avaliacoes.save(avaliacao);
    }
}
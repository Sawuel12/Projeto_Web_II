package br.ueg.trindade.projeto_web2_fullstack.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.ueg.trindade.projeto_web2_fullstack.model.Filme;
import br.ueg.trindade.projeto_web2_fullstack.model.FilmeRequest;
import br.ueg.trindade.projeto_web2_fullstack.model.Usuarios;
import br.ueg.trindade.projeto_web2_fullstack.repository.CategoriaRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.FilmeRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.UsuarioRepository;

@Service
public class FilmeService {

    private final FilmeRepository filmeRepository;
    private final UsuarioRepository usuarioRepository;
    private final CategoriaRepository categoriaRepository;

    // INJEÇÃO DOS REPOSITORIES
    public FilmeService(
        FilmeRepository filmeRepository,
        UsuarioRepository usuarioRepository,
        CategoriaRepository categoriaRepository
    ) {
        this.filmeRepository = filmeRepository;
        this.usuarioRepository = usuarioRepository;
        this.categoriaRepository = categoriaRepository;
    }

    // LISTAR OS FILMES DO USUÁRIO LOGADO
    public List<Filme> listar(String username) {
        return filmeRepository.findByDonoUsernameOrderByTituloAsc(username);
    }

    // BUSCAR FILME (somente se for do usuário logado)
    public Filme buscarPorId(Long id, String username) {
        return filmeRepository.findByIdAndDonoUsername(id, username)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Filme não encontrado"
                )
            );
    }

    // CADASTRAR FILME
    public Filme cadastrar(FilmeRequest dados, String username) {

        validar(dados);

        Usuarios dono = usuarioRepository.findByUsername(username)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuário não encontrado"
                )
            );

        Filme filme = new Filme();
        filme.setDono(dono);
        preencher(filme, dados);

        return filmeRepository.save(filme);
    }

    // ATUALIZAR FILME
    public Filme atualizar(Long id, FilmeRequest dados, String username) {

        validar(dados);

        Filme filme = buscarPorId(id, username);
        preencher(filme, dados);

        return filmeRepository.save(filme);
    }

    // EXCLUIR FILME
    public void excluir(Long id, String username) {
        Filme filme = buscarPorId(id, username);
        filmeRepository.delete(filme);
    }

    // COPIAR OS DADOS DO REQUEST PARA O FILME
    private void preencher(Filme filme, FilmeRequest dados) {

        filme.setTitulo(dados.titulo().trim());
        filme.setDescricao(dados.descricao());

        if (dados.categoriaId() == null) {
            filme.setCategoria(null);
        } else {
            filme.setCategoria(
                categoriaRepository.findById(dados.categoriaId())
                    .orElseThrow(() ->
                        new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Categoria inválida."
                        )
                    )
            );
        }
    }

    // VALIDAR DADOS
    private void validar(FilmeRequest dados) {

        if (dados == null || dados.titulo() == null || dados.titulo().isBlank()) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "O título do filme é obrigatório."
            );
        }

        if (dados.descricao() != null && dados.descricao().length() > 1000) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "A descrição deve ter no máximo 1000 caracteres."
            );
        }
    }
}
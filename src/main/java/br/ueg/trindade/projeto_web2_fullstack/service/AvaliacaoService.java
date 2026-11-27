package br.ueg.trindade.projeto_web2_fullstack.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.ueg.trindade.projeto_web2_fullstack.model.Avaliacao;
import br.ueg.trindade.projeto_web2_fullstack.model.AvaliacaoRequest;
import br.ueg.trindade.projeto_web2_fullstack.model.Filme;
import br.ueg.trindade.projeto_web2_fullstack.repository.AvaliacaoRepository;
import br.ueg.trindade.projeto_web2_fullstack.repository.FilmeRepository;

@Service
public class AvaliacaoService {

    private final AvaliacaoRepository avaliacaoRepository;
    private final FilmeRepository filmeRepository;

    // INJEÇÃO DOS REPOSITORIES
    public AvaliacaoService(
        AvaliacaoRepository avaliacaoRepository,
        FilmeRepository filmeRepository
    ) {
        this.avaliacaoRepository = avaliacaoRepository;
        this.filmeRepository = filmeRepository;
    }

    // LISTAR AS AVALIAÇÕES DE UM FILME DO USUÁRIO
    public List<Avaliacao> listarPorFilme(Long filmeId, String username) {
        Filme filme = buscarFilme(filmeId, username);
        return avaliacaoRepository
            .findByFilmeOrderByDataAssistidoDescIdDesc(filme);
    }

    // BUSCAR AVALIAÇÃO (somente se o filme for do usuário logado)
    public Avaliacao buscarPorId(Long id, String username) {
        return avaliacaoRepository.findByIdAndFilmeDonoUsername(id, username)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Avaliação não encontrada"
                )
            );
    }

    // CADASTRAR AVALIAÇÃO
    public Avaliacao cadastrar(AvaliacaoRequest dados, String username) {

        validar(dados);

        if (dados.filmeId() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Informe o filme que está sendo avaliado."
            );
        }

        Filme filme = buscarFilme(dados.filmeId(), username);

        Avaliacao avaliacao = new Avaliacao();
        avaliacao.setFilme(filme);
        preencher(avaliacao, dados);

        return avaliacaoRepository.save(avaliacao);
    }

    // ATUALIZAR AVALIAÇÃO (o filme da avaliação não muda)
    public Avaliacao atualizar(
        Long id,
        AvaliacaoRequest dados,
        String username
    ) {

        validar(dados);

        Avaliacao avaliacao = buscarPorId(id, username);
        preencher(avaliacao, dados);

        return avaliacaoRepository.save(avaliacao);
    }

    // EXCLUIR AVALIAÇÃO
    public void excluir(Long id, String username) {
        Avaliacao avaliacao = buscarPorId(id, username);
        avaliacaoRepository.delete(avaliacao);
    }

    // BUSCAR O FILME (somente se for do usuário logado)
    private Filme buscarFilme(Long filmeId, String username) {
        return filmeRepository.findByIdAndDonoUsername(filmeId, username)
            .orElseThrow(() ->
                new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Filme não encontrado"
                )
            );
    }

    // COPIAR OS DADOS DO REQUEST PARA A AVALIAÇÃO
    private void preencher(Avaliacao avaliacao, AvaliacaoRequest dados) {
        avaliacao.setNota(dados.nota());
        avaliacao.setOpiniao(dados.opiniao());
        avaliacao.setDataAssistido(
            dados.dataAssistido() != null
                ? dados.dataAssistido()
                : LocalDate.now()
        );
    }

    // VALIDAR DADOS
    private void validar(AvaliacaoRequest dados) {

        if (dados == null
            || dados.nota() == null
            || dados.nota() < 0
            || dados.nota() > 10) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "A nota deve estar entre 0 e 10."
            );
        }

        if (dados.opiniao() != null && dados.opiniao().length() > 2000) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "A opinião deve ter no máximo 2000 caracteres."
            );
        }

        if (dados.dataAssistido() != null
            && dados.dataAssistido().isAfter(LocalDate.now())) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "A data em que assistiu não pode ser futura."
            );
        }
    }
}
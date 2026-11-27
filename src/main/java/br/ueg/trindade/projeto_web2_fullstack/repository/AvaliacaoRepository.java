package br.ueg.trindade.projeto_web2_fullstack.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.projeto_web2_fullstack.model.Avaliacao;
import br.ueg.trindade.projeto_web2_fullstack.model.Filme;

public interface AvaliacaoRepository extends JpaRepository<Avaliacao, Long> {

    // AVALIAÇÕES DE UM FILME, DA MAIS RECENTE PARA A MAIS ANTIGA
    List<Avaliacao> findByFilmeOrderByDataAssistidoDescIdDesc(Filme filme);

    // BUSCA SOMENTE SE O FILME FOR DO USUÁRIO
    Optional<Avaliacao> findByIdAndFilmeDonoUsername(Long id, String username);
}
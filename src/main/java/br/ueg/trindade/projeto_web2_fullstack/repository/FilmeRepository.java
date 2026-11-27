package br.ueg.trindade.projeto_web2_fullstack.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import br.ueg.trindade.projeto_web2_fullstack.model.Filme;

public interface FilmeRepository extends JpaRepository<Filme, Long> {

    List<Filme> findByDonoUsernameOrderByTituloAsc(String username);

    Optional<Filme> findByIdAndDonoUsername(Long id, String username);

    // PREENCHE A DATA DOS FILMES CADASTRADOS ANTES DESTE CAMPO EXISTIR
    @Modifying
    @Transactional
    @Query("update Filme f set f.dataModificacao = :agora where f.dataModificacao is null")
    int preencherDatasVazias(@Param("agora") LocalDateTime agora);
}
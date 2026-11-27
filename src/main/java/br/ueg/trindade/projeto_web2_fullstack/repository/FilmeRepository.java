package br.ueg.trindade.projeto_web2_fullstack.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.ueg.trindade.projeto_web2_fullstack.model.Filme;

public interface FilmeRepository extends JpaRepository<Filme, Long> {

    List<Filme> findByDonoUsernameOrderByTituloAsc(String username);

    Optional<Filme> findByIdAndDonoUsername(Long id, String username);
}
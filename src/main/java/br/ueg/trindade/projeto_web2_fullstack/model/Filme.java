package br.ueg.trindade.projeto_web2_fullstack.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;

@Entity
public class Filme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;

    @Column(length = 1000)
    private String descricao;

    // GÊNERO DO FILME (usa a entidade Categoria que já existe)
    @ManyToOne
    @JoinColumn(name = "categoria_id")
    private Categoria categoria;

    // DATA DA ÚLTIMA MODIFICAÇÃO (preenchida automaticamente)
    private LocalDateTime dataModificacao;

    // DONO DO FILME (cada usuário tem o seu catálogo)
    @ManyToOne(optional = false)
    @JoinColumn(name = "usuario_id")
    @JsonIgnore
    private Usuarios dono;

    // AVALIAÇÕES DO FILME (ao excluir o filme, exclui as avaliações)
    @OneToMany(mappedBy = "filme", cascade = CascadeType.REMOVE)
    @JsonIgnore
    private List<Avaliacao> avaliacoes = new ArrayList<>();

    // CONSTRUTORES
    public Filme() {
    }

    // ATUALIZA A DATA SEMPRE QUE O FILME É CRIADO OU ALTERADO
    @PrePersist
    @PreUpdate
    protected void atualizarDataModificacao() {
        this.dataModificacao = LocalDateTime.now();
    }

    // ÚLTIMA NOTA CADASTRADA (a da avaliação mais recente) NO JSON
    @JsonProperty("ultimaNota")
    public Integer getUltimaNota() {
        Avaliacao ultima = null;

        for (Avaliacao atual : avaliacoes) {
            if (ultima == null || veioDepois(atual, ultima)) {
                ultima = atual;
            }
        }

        return ultima != null ? ultima.getNota() : null;
    }

    // A AVALIAÇÃO "A" É MAIS RECENTE QUE A "B"? (data assistido e, no empate, o id)
    private boolean veioDepois(Avaliacao a, Avaliacao b) {
        if (a.getDataAssistido() != null && b.getDataAssistido() != null) {
            int comparacao = a.getDataAssistido().compareTo(b.getDataAssistido());

            if (comparacao != 0) {
                return comparacao > 0;
            }
        }

        return a.getId() != null && b.getId() != null && a.getId() > b.getId();
    }

    // GETTERS E SETTERS
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }

    public LocalDateTime getDataModificacao() {
        return dataModificacao;
    }

    public void setDataModificacao(LocalDateTime dataModificacao) {
        this.dataModificacao = dataModificacao;
    }

    public Usuarios getDono() {
        return dono;
    }

    public void setDono(Usuarios dono) {
        this.dono = dono;
    }

    public List<Avaliacao> getAvaliacoes() {
        return avaliacoes;
    }

    public void setAvaliacoes(List<Avaliacao> avaliacoes) {
        this.avaliacoes = avaliacoes;
    }
}
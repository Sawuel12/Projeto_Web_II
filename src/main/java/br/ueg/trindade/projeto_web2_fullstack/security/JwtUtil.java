package br.ueg.trindade.projeto_web2_fullstack.security;

import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.List;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import br.ueg.trindade.projeto_web2_fullstack.model.Permissao;
import br.ueg.trindade.projeto_web2_fullstack.model.Usuarios;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    // 8 horas
    private static final long EXPIRACAO_MS = 8L * 60 * 60 * 1000;

    @Value("${jwt.secret}")
    private String secret;

    private SecretKey chave() {
        return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    // GERAR TOKEN
    public String gerarToken(Usuarios usuario) {
        List<String> permissoes = usuario.getPermissoes().stream()
            .map(Permissao::getNome)
            .toList();

        Date agora = new Date();

        return Jwts.builder()
            .subject(usuario.getUsername())
            .claim("permissoes", permissoes)
            .issuedAt(agora)
            .expiration(new Date(agora.getTime() + EXPIRACAO_MS))
            .signWith(chave())
            .compact();
    }

    // LER O CONTEÚDO DO TOKEN
    public Claims extrairClaims(String token) {
        return Jwts.parser()
            .verifyWith(chave())
            .build()
            .parseSignedClaims(token)
            .getPayload();
    }

    // VALIDAR (assinatura correta e não expirado)
    public boolean tokenValido(String token) {
        try {
            extrairClaims(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
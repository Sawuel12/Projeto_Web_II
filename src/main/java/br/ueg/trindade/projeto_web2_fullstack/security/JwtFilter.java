package br.ueg.trindade.projeto_web2_fullstack.security;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain chain
    ) throws ServletException, IOException {

        String auth = request.getHeader("Authorization");

        if (auth != null && auth.startsWith("Bearer ")) {
            String token = auth.substring(7);

            if (jwtUtil.tokenValido(token)) {
                Claims claims = jwtUtil.extrairClaims(token);
                String username = claims.getSubject();

                List<?> permissoes = claims.get("permissoes", List.class);
                List<GrantedAuthority> authorities = new ArrayList<>();

                if (permissoes != null) {
                    for (Object permissao : permissoes) {
                        authorities.add(
                            new SimpleGrantedAuthority("ROLE_" + permissao)
                        );
                    }
                }

                UsernamePasswordAuthenticationToken authentication =
                    new UsernamePasswordAuthenticationToken(
                        username, null, authorities
                    );

                SecurityContextHolder.getContext()
                    .setAuthentication(authentication);
            }
        }

        chain.doFilter(request, response);
    }
}
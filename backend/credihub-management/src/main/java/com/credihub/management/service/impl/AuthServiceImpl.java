package com.credihub.management.service.impl;

import com.credihub.management.dto.request.LoginRequest;
import com.credihub.management.dto.request.RegisterRequest;
import com.credihub.management.dto.response.AuthResponse;
import com.credihub.management.entity.User;
import com.credihub.management.exception.DuplicateResourceException;
import com.credihub.management.repository.UserRepository;
import com.credihub.management.service.AuthService;
import com.credihub.management.service.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository     userRepository;
    private final PasswordEncoder    passwordEncoder;
    private final JwtService         jwtService;
    private final AuthenticationManager authenticationManager;

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new DuplicateResourceException("El nombre de usuario ya está registrado");
        }
        User user = User.builder()
                .username(request.username())
                .hashedPassword(passwordEncoder.encode(request.password()))
                .build();
        userRepository.save(user);
        return new AuthResponse(jwtService.generateToken(user));
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );
        User user = userRepository.findByUsername(request.username()).orElseThrow();
        return new AuthResponse(jwtService.generateToken(user));
    }
}

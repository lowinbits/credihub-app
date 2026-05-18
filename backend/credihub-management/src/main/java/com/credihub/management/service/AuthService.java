package com.credihub.management.service;

import com.credihub.management.dto.request.LoginRequest;
import com.credihub.management.dto.request.RegisterRequest;
import com.credihub.management.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}

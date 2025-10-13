package com.example.blog.service;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import com.example.blog.entity.User;

public interface UserService {

	UserDetails loadUserByUsername(String username) throws UsernameNotFoundException;

	ResponseEntity<String> signup(User user);


}

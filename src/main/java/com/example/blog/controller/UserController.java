	package com.example.blog.controller;
	
	import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.blog.entity.User;
import com.example.blog.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
	
	@RestController
	@RequestMapping("/api/auth")
	public class UserController {
	
	    private final UserService userService;
	    private final AuthenticationManager authenticationManager;
	
	    @Autowired
	    public UserController(UserService userService, AuthenticationManager authenticationManager) {
	        this.userService = userService;
	        this.authenticationManager = authenticationManager;
	    }
	
	    @PostMapping("/signup")
	    public ResponseEntity<String> signup(@RequestBody User user) {
	        return userService.signup(user);
	    }
	
	    
	    
	 

	 @PostMapping("/login")
	 public ResponseEntity<String> login(@RequestBody User loginRequest, HttpServletRequest request) {
		    try {
		        Authentication auth = authenticationManager.authenticate(
		            new UsernamePasswordAuthenticationToken(
		                loginRequest.getUsername(),
		                loginRequest.getPassword()
		            )
		        );

		        SecurityContextHolder.getContext().setAuthentication(auth);

		        HttpSession session = request.getSession(true);
		        session.setAttribute(
		            HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
		            SecurityContextHolder.getContext()
		        );

		        return ResponseEntity.ok("Login successful");
		    } catch (Exception e) {
		        return ResponseEntity.status(401).body("Invalid credentials");
		    }
		}

	}

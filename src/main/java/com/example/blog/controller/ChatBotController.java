package com.example.blog.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.blog.service.ChatBotService;

import reactor.core.publisher.Flux;

@RestController
@RequestMapping("/api/blogs")
public class ChatBotController {
	
	@Autowired
	private ChatBotService service;
	
	@GetMapping("/ask")
	public String dbSearch(@RequestParam String message) {
		return service.dbSearch(message);
	}
   
}

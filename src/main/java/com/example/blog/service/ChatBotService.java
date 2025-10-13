package com.example.blog.service;

import reactor.core.publisher.Flux;

public interface ChatBotService {

	String dbSearch(String message);

}

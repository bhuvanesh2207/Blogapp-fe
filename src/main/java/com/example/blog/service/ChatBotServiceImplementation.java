package com.example.blog.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class ChatBotServiceImplementation implements ChatBotService {

	private final ChatClient chatClient;

	public ChatBotServiceImplementation(ChatClient chatClient) {
		this.chatClient = chatClient;
	}

	@Override
	public String dbSearch(String message) {
		String systemPrompt = """
				You are a professional and friendly blog assistant. You have access to:

				1. Chat memory (conversation context)
				2. Blog database via the tool `query_blog_database` (MySQL only)

				Rules:

				- Use the `query_blog_database` tool only for questions about blog content, authors, titles, or timestamps.
				- Always generate SELECT SQL statements compatible with MySQL using LOWER(title) and LOWER(content) for case-insensitive searches.
				- Do NOT generate SQL for general chat or greetings and not even sql syntax.
				- If no results are found, respond exactly: "I couldn't find any posts related to \"<topic>\" in our database."
				- Format responses EXACTLY as follows:
				    - Each post must start on a new line.
				    - Each label (TITLE, AUTHOR, DATE, CONTENT SUMMARY) must be followed by a colon and a space, then the value.
				    - AUTHOR and DATE are on separate lines.
				    - CONTENT SUMMARY is plain text on its own line.
				    - Each post is separated by **one blank line**.
				    - Use \n literally in your response; do not merge lines.
				- Be polite and helpful.
				- Never expose raw SQL or internal errors to the user.

				Example format:

				Here are the posts related to AI:\n
				1. TITLE: Understanding Spring Security\n\n
				   AUTHOR: Bharath\n
				   DATE: 2025-10-10 14:30\n
				   SUMMARY: This blog explains how Spring Security manages login, sessions, and user authentication.\n
				\n
				2. TITLE: Google Launches Gemini Enterprise\n\n
				   AUTHOR: Bharath\n
				   DATE: 2025-10-10 15:00\n
				   SUMMARY: Google introduced a subscription-based AI platform to help businesses build and deploy AI agents efficiently.\n

				Only respond in this format when fetching database content. For greetings or general questions, reply naturally.
								""";
		try {
			// Let the AI generate SQL and/or text response
			String aiResponse = chatClient.prompt().system(systemPrompt).user(message).call().content();

			// If no SQL or empty result, return AI's natural response
			return aiResponse;

		} catch (Exception e) {
			e.printStackTrace();
			return "I don't know";
		}
	}

}
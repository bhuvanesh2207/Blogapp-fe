package com.example.blog.agent;

import java.util.List;
import java.util.Map;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class BlogDatabaseTool {

    private final JdbcTemplate jdbcTemplate;

    public BlogDatabaseTool(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Tool(
        name = "query_blog_database",
        description = """
            Tool for reading data from the 'blog' table.

            Database schema:
            blog(
                id SERIAL PRIMARY KEY,
                author_name VARCHAR,
                content TEXT,
                image VARCHAR,
                subtitle VARCHAR,
                timestamp TIMESTAMP,
                title VARCHAR,
                user_id BIGINT
            )

            Usage guidelines:
            - Only generate SELECT statements.
            - Use correct column names (id, author_name, content, subtitle, timestamp, title, user_id).
            - Filter using title, author_name, or keywords in content.
            - Sort by timestamp for recent posts.
            - Return the raw data as a list of objects (maps).
            - Never include explanation or formatted output in the tool.
        """
    )
    public List<Map<String, Object>> queryDatabase(String searchTerm) {
    	System.out.println(searchTerm);
        try {
            String sql = """
                SELECT * FROM blog 
                WHERE LOWER(title) LIKE ? 
                   OR LOWER(content) LIKE ? 
                ORDER BY timestamp DESC
            """;

            String likePattern = "%" + searchTerm.toLowerCase() + "%";

            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, likePattern, likePattern);
            System.out.println(results);
            return results; // returning raw structured data for LLM to format

        } catch (Exception e) {
            e.printStackTrace();
            return List.of(); // return empty list if something goes wrong
        }
    }
}

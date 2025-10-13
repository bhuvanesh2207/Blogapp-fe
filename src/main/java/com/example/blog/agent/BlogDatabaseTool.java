package com.example.blog.agent;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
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
            - Return concise query results in plain text.
            - Never include explanation or SQL in the output.
        """
    )
    public String queryDatabase(String searchTerm) {
        try {
            // ✅ MySQL-compatible query (case-insensitive)
            String sql = """
                SELECT * FROM blog 
                WHERE LOWER(title) LIKE ? 
                   OR LOWER(content) LIKE ? 
                ORDER BY timestamp DESC
            """;

            String likePattern = "%" + searchTerm.toLowerCase() + "%";

            List<Map<String, Object>> results = jdbcTemplate.queryForList(sql, likePattern, likePattern);

            if (results.isEmpty()) {
                return "I couldn't find any posts related to \"" + searchTerm + "\" in our Page.";
            }

            StringBuilder sb = new StringBuilder();
            int count = 1;
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

            for (Map<String, Object> row : results) {
                sb.append(count).append(". TITLE: ")
                  .append(row.getOrDefault("title", "N/A")).append("\n")
                  .append("   AUTHOR: ")
                  .append(row.getOrDefault("author_name", "N/A")).append("\n");

                Object ts = row.get("timestamp");
                if (ts != null) {
                    String formattedDate;
                    if (ts instanceof LocalDateTime) {
                        formattedDate = ((LocalDateTime) ts).format(formatter);
                    } else {
                        formattedDate = ts.toString();
                    }
                    sb.append("   DATE: ").append(formattedDate).append("\n");
                } else {
                    sb.append("   DATE: N/A\n");
                }

                sb.append("   CONTENT SUMMARY: ")
                  .append(row.getOrDefault("content", "N/A")).append("\n\n");

                count++;
            }

            return sb.toString().trim();

        } catch (Exception e) {
            e.printStackTrace();
            return "I couldn't retrieve posts at the moment. Please try again later.";
        }
    }
}

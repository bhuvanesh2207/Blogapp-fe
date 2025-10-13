package com.example.blog.service;

import java.util.List;

import org.springframework.http.ResponseEntity;

import com.example.blog.DTO.BlogDTO;
import com.example.blog.entity.Blog;

public interface BlogService {

	ResponseEntity<String> createBlog(BlogDTO blog);

	ResponseEntity<String> updateBlog(Long blogId, BlogDTO blogDTO);
	
	ResponseEntity<String> deleteBlog(Long blogId);

    List<Blog> getAllBlogs();

    Blog getBlogById(Long blogId);

	List<Blog> getBlogsForCurrentUser();
}

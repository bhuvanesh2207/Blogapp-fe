package com.example.blog.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.blog.DTO.BlogDTO;
import com.example.blog.entity.Blog;
import com.example.blog.service.BlogService;

@RestController
@RequestMapping("/api/blogs")
public class BlogController {
	
	@Autowired
	private BlogService blogService;
	
	@PostMapping("/create")
	public ResponseEntity<String> createBlog(@RequestBody BlogDTO blog){
		return blogService.createBlog(blog);
	}
	
	@PutMapping("/update/{id}")
    public ResponseEntity<String> updateBlog(@PathVariable("id") Long blogId,
                                             @RequestBody BlogDTO blogDTO) {
        return blogService.updateBlog(blogId, blogDTO);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteBlog(@PathVariable("id") Long blogId) {
        return blogService.deleteBlog(blogId);
    }

    @GetMapping("/all")
    public List<Blog> getAllBlogs() {
        return blogService.getAllBlogs();
    }

    @GetMapping("/{id}")
    public Blog getBlogById(@PathVariable("id") Long blogId) {
        return blogService.getBlogById(blogId);
    }
    
    @GetMapping("/myblogs")
    public List<Blog> getBlogsForCurrentUser() {
        return blogService.getBlogsForCurrentUser();
    }
}

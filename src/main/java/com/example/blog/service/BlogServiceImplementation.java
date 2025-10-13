package com.example.blog.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.blog.DTO.BlogDTO;
import com.example.blog.entity.Blog;
import com.example.blog.entity.User;
import com.example.blog.repository.BlogRepository;
import com.example.blog.repository.UserRepository;

@Service
public class BlogServiceImplementation implements BlogService {

    @Autowired
    private BlogRepository blogRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public ResponseEntity<String> createBlog(BlogDTO blogDTO) {
        // Get logged-in user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName(); // logged-in username

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Create Blog entity
        Blog blog = new Blog();
        blog.setTitle(blogDTO.getTitle());
        blog.setSubtitle(blogDTO.getSubtitle());
        blog.setContent(blogDTO.getContent());
        blog.setImage(blogDTO.getImage());
        blog.setAuthorName(user.getUsername());
        blog.setUser(user);

        blogRepository.save(blog);
        return ResponseEntity.ok("Blog created successfully");
    }

    @Override
    public ResponseEntity<String> updateBlog(Long blogId, BlogDTO blogDTO) {
        Blog blog = blogRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog not found"));

        blog.setTitle(blogDTO.getTitle());
        blog.setSubtitle(blogDTO.getSubtitle());
        blog.setContent(blogDTO.getContent());
        blog.setImage(blogDTO.getImage());

        blogRepository.save(blog);
        return ResponseEntity.ok("Blog updated successfully");
    }

    @Override
    public ResponseEntity<String> deleteBlog(Long blogId) {
        Blog blog = blogRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog not found"));

        blogRepository.delete(blog);
        return ResponseEntity.ok("Blog deleted successfully");
    }

    @Override
    public List<Blog> getAllBlogs() {
        return blogRepository.findAll();
    }

    @Override
    public Blog getBlogById(Long blogId) {
        return blogRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog not found"));
    }

	
   
	@Override
	public List<Blog> getBlogsForCurrentUser() {
	    // Get logged-in user
	    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
	    String username = auth.getName();

	    User user = userRepository.findByUsername(username)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    return blogRepository.findByUser(user); 
	}

}

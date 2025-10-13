package com.example.blog.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.blog.entity.Blog;
import com.example.blog.entity.User;

public interface BlogRepository extends JpaRepository<Blog, Long>{

	List<Blog> findByUser(User user);

}

package com.example.blog.DTO;

import java.time.LocalDateTime;

public class BlogDTO {
	
		private String title;
		private String subtitle;
		private String content;
	
		private String image;
	
		private LocalDateTime timestamp;
	
		private String authorName;

	public BlogDTO() {
		super();
		// TODO Auto-generated constructor stub
	}

	public BlogDTO(String title, String subtitle, String content, String image, LocalDateTime timestamp,
			String authorName) {
		super();
		this.title = title;
		this.subtitle = subtitle;
		this.content = content;
		this.image = image;
		this.timestamp = timestamp;
		this.authorName = authorName;
	}

	@Override
	public String toString() {
		return "BlogDTO [title=" + title + ", subtitle=" + subtitle + ", content=" + content + ", image=" + image
				+ ", timestamp=" + timestamp + ", authorName=" + authorName + "]";
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getSubtitle() {
		return subtitle;
	}

	public void setSubtitle(String subtitle) {
		this.subtitle = subtitle;
	}

	public String getContent() {
		return content;
	}

	public void setContent(String content) {
		this.content = content;
	}

	public String getImage() {
		return image;
	}

	public void setImage(String image) {
		this.image = image;
	}

	public LocalDateTime getTimestamp() {
		return timestamp;
	}

	public void setTimestamp(LocalDateTime timestamp) {
		this.timestamp = timestamp;
	}

	public String getAuthorName() {
		return authorName;
	}

	public void setAuthorName(String authorName) {
		this.authorName = authorName;
	}

}

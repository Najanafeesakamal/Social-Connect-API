# SocialConnect API

A simple backend API for managing social media posts and user interactions.  
Built with **Node.js + Express**, deployed on **Render**.

---

## 🚀 Features
- Create new posts (with content, author, tags).
- Fetch all posts sorted by latest.
- Posts stored in `data/posts.json`.

---

## 📌 API Endpoints

### 1. Create a Post
**POST** `/api/posts`

Request Body:
```json
{
  "content": "Hello SocialConnect 🚀",
  "author": "Naja",
  "tags": ["fun", "api"]
}

const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const POSTS_FILE = path.join(__dirname, "data", "posts.json");

// Utility: read posts from file
function readPosts() {
  try {
    const data = fs.readFileSync(POSTS_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Utility: write posts to file
function writePosts(posts) {
  fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
}

// ✅ Task 1: Create a new post
app.post("/api/posts", (req, res) => {
  const { content, author, tags } = req.body;

  // Validation
  if (!content || !author) {
    return res.status(400).json({ error: "Content and author are required" });
  }
  if (content.length < 1 || content.length > 280) {
    return res.status(400).json({ error: "Content must be 1-280 characters" });
  }
  if (tags && (!Array.isArray(tags) || tags.length > 5)) {
    return res.status(400).json({ error: "Tags must be an array with max 5 items" });
  }

  const posts = readPosts();

  const newPost = {
    postId: Date.now().toString(),
    content,
    author,
    tags: tags || [],
    createdAt: new Date().toISOString(),
    likes: 0,
    status: "published"
  };

  posts.push(newPost);
  writePosts(posts);

  res.status(201).json(newPost);
});

// ✅ Task 2: Get all posts
app.get("/api/posts", (req, res) => {
  try {
    const posts = readPosts();
    const sorted = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(sorted);
  } catch (err) {
    res.status(500).json({ error: "Could not read posts" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

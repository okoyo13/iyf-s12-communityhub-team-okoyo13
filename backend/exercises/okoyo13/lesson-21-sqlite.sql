-- Lesson 21.5: SQL Fundamentals
-- Rodricks Okoyo (okoyo13)

-- Create users table
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE
);

-- Create posts table
CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    likes INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insert users
INSERT INTO users (id, username, email) VALUES
(1, 'maisori', 'maisori@example.com'),
(2, 'amina', 'amina@example.com');

-- Insert at least three posts
INSERT INTO posts (user_id, title, likes) VALUES
(1, 'Hello SQL', 3),
(2, 'Joins are fun', 7),
(1, 'Second post', 1);

-- 1. Display all posts ordered by likes (highest first)
SELECT * FROM posts
ORDER BY likes DESC;

-- 2. Display posts by a specific author
SELECT posts.*
FROM posts
JOIN users ON posts.user_id = users.id
WHERE users.username = 'maisori';

-- 3. Join posts with users to display post authors
SELECT
    posts.id,
    posts.title,
    posts.likes,
    users.username AS author
FROM posts
JOIN users ON posts.user_id = users.id;
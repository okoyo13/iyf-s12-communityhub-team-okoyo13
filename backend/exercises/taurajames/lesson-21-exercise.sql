-- Lesson 21: SQLite Exercise
-- Task 21.5

DROP TABLE IF EXISTS posts;
DROP TABLE IF EXISTS users;

CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    author TEXT NOT NULL,
    title TEXT NOT NULL,
    likes INTEGER DEFAULT 0
);
INSERT INTO posts (author, title, likes) VALUES
    ('taurajames', 'Hello SQL', 3),
    ('taurajames', 'Learning SQLite', 5),
    ('maisori', 'My First Database', 2);
    SELECT * FROM posts;
    -- TODO 2.1: Test NOT NULL
---INSERT INTO posts (author, likes)
---VALUES ('mallory', 5);
-- TODO 2.2: Test DEFAULT value
INSERT INTO posts (author, title)
VALUES ('mallory', 'Testing default likes');

SELECT * FROM posts;

-- TODO 2.3: Why database-level validation is stronger
-- Database-level NOT NULL constraints protect the data even when someone
-- inserts records using a different application or database tool.
-- Application-level validation only works when data passes through
-- the application code, so another program could bypass it.

-- TODO 3.1: Sort posts by likes, highest first
SELECT * FROM posts
ORDER BY likes DESC;

-- TODO 3.2: Filter posts by author
SELECT * FROM posts
WHERE author = 'taurajames';

-- TODO 3.3: Count posts per author
SELECT author, COUNT(*)
FROM posts
GROUP BY author;

-- TODO 4.1: Create users table
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL
);

INSERT INTO users (username, email) VALUES
    ('taurajames', 'taura@example.com'),
    ('maisori', 'maisori@example.com');

-- TODO 4.2: Add user_id to posts
ALTER TABLE posts
ADD COLUMN user_id INTEGER REFERENCES users(id);

-- Assign posts to their respective users
UPDATE posts
SET user_id = 1
WHERE author = 'taurajames';

UPDATE posts
SET user_id = 2
WHERE author = 'maisori';

-- TODO 4.3: Join posts and users
SELECT posts.title, users.email
FROM posts
JOIN users ON posts.user_id = users.id;

--     1. Schema
--     2. Validation
--     3. Casting and defaults
--     4. Mapping
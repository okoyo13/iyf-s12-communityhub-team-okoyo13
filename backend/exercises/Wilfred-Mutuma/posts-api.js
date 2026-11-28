// Week 10 - Posts API Exercise
// Author: Wilfred Mutuma

let posts = [
  {
    id: 1,
    title: "Welcome to CommunityHub",
    content: "A platform for sharing ideas and connecting.",
    author: "Rodricks Okoyo",
    likes: 5,
  },
  {
    id: 2,
    title: "Learning Node.js",
    content: "Today I learned about Express and APIs.",
    author: "Wilfred Mutuma",
    likes: 10,
  },
  {
    id: 3,
    title: "Community Collaboration",
    content: "Teamwork makes projects successful.",
    author: "Taura James",
    likes: 3,
  },
];

// Generate unique post IDs
let nextId = Math.max(...posts.map((post) => post.id)) + 1;

// GET all posts
function getAllPosts() {
  return posts;
}

// GET post by ID
function getPostById(id) {
  return posts.find((post) => post.id === id);
}

// CREATE a post
function createPost(title, content, author) {
  if (
    !title ||
    !content ||
    !author ||
    title.trim() === "" ||
    content.trim() === "" ||
    author.trim() === ""
  ) {
    return "Error: Title, content and author are required.";
  }

  const newPost = {
    id: nextId++,
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    likes: 0,
  };

  posts.push(newPost);

  return newPost;
}

// UPDATE a post
function updatePost(id, updatedData) {
  const post = getPostById(id);

  if (!post) {
    return "Error: Post not found.";
  }

  if (updatedData.title !== undefined) {
    post.title = updatedData.title;
  }

  if (updatedData.content !== undefined) {
    post.content = updatedData.content;
  }

  if (updatedData.author !== undefined) {
    post.author = updatedData.author;
  }

  return post;
}

// DELETE a post
function deletePost(id) {
  const postExists = posts.some((post) => post.id === id);

  if (!postExists) {
    return "Error: Post not found.";
  }

  posts = posts.filter((post) => post.id !== id);

  return "Post deleted successfully.";
}

// LIKE a post
function likePost(id) {
  const post = getPostById(id);

  if (!post) {
    return "Error: Post not found.";
  }

  post.likes++;

  return post;
}

// SEARCH posts by title or content
function searchPosts(keyword) {
  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(keyword.toLowerCase()) ||
      post.content.toLowerCase().includes(keyword.toLowerCase()),
  );
}

// FILTER posts by author
function filterByAuthor(author) {
  return posts.filter(
    (post) => post.author.toLowerCase() === author.toLowerCase(),
  );
}

// SORT posts by popularity
function sortByLikes() {
  return [...posts].sort((a, b) => b.likes - a.likes);
}

// PAGINATE posts
function paginatePosts(page, limit) {
  if (page < 1 || limit < 1) {
    return "Error: Page and limit must be greater than zero.";
  }

  const startIndex = (page - 1) * limit;

  return posts.slice(startIndex, startIndex + limit);
}

// Demonstration
console.log("=== COMMUNITYHUB POSTS API ===");

// GET all posts
console.log("\nAll Posts:");
console.log(getAllPosts());

// GET post by ID
console.log("\nFind Post ID 2:");
console.log(getPostById(2));

// CREATE post
console.log("\nCreate Post:");
console.log(
  createPost(
    "Backend Development",
    "Learning CRUD operations with Node.js.",
    "Wilfred Mutuma",
  ),
);

// UPDATE post
console.log("\nUpdate Post ID 1:");
console.log(
  updatePost(1, {
    title: "Updated CommunityHub Welcome",
  }),
);

// LIKE post
console.log("\nLike Post ID 2:");
console.log(likePost(2));

// SEARCH posts
console.log("\nSearch for 'Node.js':");
console.log(searchPosts("Node.js"));

// FILTER by author
console.log("\nFilter by Wilfred Mutuma:");
console.log(filterByAuthor("Wilfred Mutuma"));

// SORT by likes
console.log("\nSort by Likes:");
console.log(sortByLikes());

// PAGINATE
console.log("\nPaginate (Page 1, 2 Posts):");
console.log(paginatePosts(1, 2));

// DELETE post
console.log("\nDelete Post ID 3:");
console.log(deletePost(3));

// CREATE another post to test unique IDs
console.log("\nCreate Another Post After Deletion:");
console.log(
  createPost(
    "Unique ID Test",
    "Testing that post IDs are not reused.",
    "Wilfred Mutuma",
  ),
);

// FINAL posts
console.log("\nFinal Posts:");
console.log(getAllPosts());
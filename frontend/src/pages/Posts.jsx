import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { postsAPI } from "../services/api";
import "./Posts.css";

function Posts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await postsAPI.getAll();
        setData(Array.isArray(response) ? response : response.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  const filteredPosts = data.filter((post) => {
    const search = searchTerm.toLowerCase();

    return (
      post.title.toLowerCase().includes(search) ||
      post.content.toLowerCase().includes(search)
    );
  });

  if (loading) {
    return (
      <main className="posts-page">
        <h1>Community Posts</h1>
        <p className="posts-message" role="status">
          Loading posts...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="posts-page">
        <h1>Community Posts</h1>
        <p className="posts-message" role="alert">
          Unable to load posts: {error}
        </p>
      </main>
    );
  }

  return (
    <main className="posts-page">
      <h1>Community Posts</h1>

      <p className="posts-intro">
        Explore what members of the community are sharing.
      </p>

      <label htmlFor="post-search">Search posts</label>

      <input
        className="posts-search"
        id="post-search"
        type="search"
        placeholder="Search by title or content..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <p className="posts-count" aria-live="polite">
        Showing {filteredPosts.length} posts
      </p>

      <section className="posts-results" aria-label="Community posts">
        {filteredPosts.length === 0 ? (
          <p>No posts match your search.</p>
        ) : (
          filteredPosts.map((post) => (
            <article className="api-post-card" key={post._id}>
              <h2>
                <Link to={`/posts/${post._id}`}>{post.title}</Link>
              </h2>

              <p>{post.content}</p>

              <p className="api-post-meta">
                Author: {post.author?.name || "Unknown"}
              </p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default Posts;

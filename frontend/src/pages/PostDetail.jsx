import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { postsAPI } from "../services/api";
import LoadingSpinner from "../exercises/Wilfred-Mutuma/components/shared/LoadingSpinner";
import ErrorMessage from "../exercises/Wilfred-Mutuma/components/shared/ErrorMessage";
import "./PostDetail.css";

function PostDetail() {
  const { postId } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPost = useCallback(async () => {
    try {
      const response = await postsAPI.getById(postId);
      setPost(response);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  if (loading) {
    return <LoadingSpinner text="Loading post details..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchPost} />;
  }

  if (!post || !post._id) {
    return (
      <section className="post-detail">
        <h1>Post Not Found</h1>
        <p>The requested post could not be found.</p>
        <Link to="/posts">Back to Posts</Link>
      </section>
    );
  }

  return (
    <article className="post-detail">
      <Link to="/posts">Back to Posts</Link>

      <h1>{post.title}</h1>

      <p>{post.content}</p>

      <small>Post ID: {post._id}</small>

      <p>Author: {post.author?.name || "Unknown"}</p>
    </article>
  );
}

export default PostDetail;

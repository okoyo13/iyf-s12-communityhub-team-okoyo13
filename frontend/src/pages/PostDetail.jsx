import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { postsAPI, commentsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../exercises/Wilfred-Mutuma/components/shared/LoadingSpinner";
import ErrorMessage from "../exercises/Wilfred-Mutuma/components/shared/ErrorMessage";
import "./PostDetail.css";

function PostDetail() {
  const { postId } = useParams();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [liking, setLiking] = useState(false);
  const [likeError, setLikeError] = useState("");
  const [likeSuccess, setLikeSuccess] = useState("");

  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [commentsError, setCommentsError] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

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

  const fetchComments = useCallback(async () => {
    try {
      setCommentsLoading(true);
      setCommentsError("");

      const response = await commentsAPI.getByPost(postId);
      setComments(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setCommentsError(err.message);
    } finally {
      setCommentsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [fetchPost, fetchComments]);

  async function handleLike() {
    try {
      setLiking(true);
      setLikeError("");
      setLikeSuccess("");

      await postsAPI.like(postId);
      setLikeSuccess("Post liked successfully.");

      await fetchPost();
    } catch (err) {
      setLikeError(err.message);
    } finally {
      setLiking(false);
    }
  }

  async function handleCommentSubmit(event) {
    event.preventDefault();

    if (!commentContent.trim()) {
      setSubmitError("Please enter a comment.");
      return;
    }

    try {
      setSubmittingComment(true);
      setSubmitError("");
      setSubmitSuccess("");

      await commentsAPI.create(postId, {
        content: commentContent.trim(),
      });

      setCommentContent("");
      setSubmitSuccess("Comment added successfully.");

      await fetchComments();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmittingComment(false);
    }
  }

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
    <main className="post-detail">
      <Link to="/posts">Back to Posts</Link>

      <article>
        <h1>{post.title}</h1>

        <p>{post.content}</p>

        <p>Author: {post.author?.name || "Unknown"}</p>

        <p>Likes: {post.likes ?? 0}</p>

        {user ? (
          <button type="button" onClick={handleLike} disabled={liking}>
            {liking ? "Liking..." : "Like"}
          </button>
        ) : (
          <p>
            <Link to="/login">Log in</Link> to like this post.
          </p>
        )}

        {likeError && <p role="alert">{likeError}</p>}

        {likeSuccess && <p role="status">{likeSuccess}</p>}
      </article>

      <section className="post-comments">
        <h2>Comments ({comments.length})</h2>

        {commentsLoading ? (
          <p role="status">Loading comments...</p>
        ) : commentsError ? (
          <p role="alert">
            Unable to load comments: {commentsError}
          </p>
        ) : comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          <div className="comments-list">
            {comments.map((comment) => (
              <article className="comment-card" key={comment._id}>
                <p>{comment.content}</p>

                <small>
                  By {comment.author?.name || "Community member"}
                </small>
              </article>
            ))}
          </div>
        )}

        {user ? (
          <form onSubmit={handleCommentSubmit}>
            <h3>Add a Comment</h3>

            <label htmlFor="comment-content">
              Your comment
            </label>

            <textarea
              id="comment-content"
              value={commentContent}
              onChange={(event) => setCommentContent(event.target.value)}
              placeholder="Share your thoughts with the community..."
              required
            />

            {submitError && (
              <p role="alert">{submitError}</p>
            )}

            {submitSuccess && (
              <p role="status">{submitSuccess}</p>
            )}

            <button type="submit" disabled={submittingComment}>
              {submittingComment ? "Submitting..." : "Submit Comment"}
            </button>
          </form>
        ) : (
          <p>
            <Link to="/login">Log in</Link> to add a comment.
          </p>
        )}
      </section>
    </main>
  );
}

export default PostDetail;
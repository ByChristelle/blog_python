import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";
import { toggleLike } from "../../api/likes.api";
import { createComment } from "../../api/comments.api";
import "./PostCard.css";
import { stripHtml } from "../../utils/stripHtml";

const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 15" />
  </svg>
);

const IconHeart = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const IconBubble = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [totalLikes, setTotalLikes] = useState(post.total_likes ?? 0);
  const [commentCount ,setCommentCount] = useState(post.comment_count ?? 0);
  const [showComment, setShowComment] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLike = async () => {
    const res = await toggleLike(post.id);
    setLiked(res.data.liked);
    setTotalLikes(res.data.total_likes);
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const res = await createComment(post.id, { content: commentText });
      navigate(`/posts/${post.id}?highlight=${res.data.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article className="glass-panel post-card">

    
      <div className="post-card__body">

        <p className="post-card__meta">
          <span className="post-card__author">@{post.author.username}</span>
          <span className="post-card__sep" aria-hidden="true">·</span>
          <IconClock />
          {formatDate(post.created_at)}
        </p>
        <h2 className="post-card__title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>
           {post.image_url && (
        <img 
          src={`${import.meta.env.VITE_API_URL}${post.image_url}`}
          alt={post.title}
          className="post-card__image" 
        />
      )}
      
        
       {post.content && (
          <p className="post-card__excerpt">
            {stripHtml(post.content).slice(0, 120)}
            {stripHtml(post.content).length > 120 ? "…" : ""}
          </p>
        )}
      </div>

      <div className="post-card__footer">
        <div className="post-card__actions">
          {/* Like */}
          <button
            type="button"
            className={`post-card__action-btn${liked ? " post-card__action-btn--liked" : ""}`}
            onClick={handleLike}
            aria-label={liked ? "Retirer le like" : "Liker"}
          >
            <IconHeart filled={liked} />
            <span>{totalLikes > 0 ? totalLikes : ""}</span>
          </button>

          {/* Commenter */}
          <button
            type="button"
            className={`post-card__action-btn${showComment ? " post-card__action-btn--active" : ""}`}
            onClick={() => setShowComment((v) => !v)}
            aria-label="Commenter"
            aria-expanded={showComment} 
          >
            <IconBubble />
            <span>{commentCount > 0 ? commentCount : ""}</span>
          </button>
        </div>

        <Link to={`/posts/${post.id}`} className="post-card__link">
          Lire <IconArrow />
        </Link>
      </div>

      {showComment && (
        <form className="post-card__comment-form" onSubmit={handleCommentSubmit}>
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Écrire un commentaire…"
            rows={2}
            autoFocus
          />
          <div className="post-card__comment-actions">
            <button type="button" className="btn-ghost" onClick={() => setShowComment(false)}>
              Annuler
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "…" : "Commenter"}
            </button>
          </div>
        </form>
      )}
    </article>
  );
};

export default PostCard;

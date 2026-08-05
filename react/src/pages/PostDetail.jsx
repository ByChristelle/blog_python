import { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import { getPost, deletePost } from "../api/posts.api";
import { getComments } from "../api/comments.api";
import { formatDate } from "../utils/formatDate";
import { useAuth } from "../hooks/useAuth";
import { useNotify } from "../hooks/useNotify";
import LikeButton from "../components/blog/LikeButton";
import CommentForm from "../components/blog/CommentForm";
import CommentList from "../components/blog/CommentList";
import "./PostDetail.css";

const PostDetail = () => {
  const { postId } = useParams();
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get("highlight")
    ? Number(searchParams.get("highlight"))
    : null;

  const { user } = useAuth();
  const { notify, confirm } = useNotify();
  const navigate = useNavigate();
  const highlightRef = useRef(null);

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [postRes, commentsRes] = await Promise.all([
        getPost(postId),
        getComments(postId),
      ]);
      setPost(postRes.data);

      // Put highlighted comment first if present
      const all = commentsRes.data;
      if (highlightId) {
        const idx = all.findIndex((c) => c.id === highlightId);
        if (idx > 0) {
          const sorted = [all[idx], ...all.slice(0, idx), ...all.slice(idx + 1)];
          setComments(sorted);
        } else {
          setComments(all);
        }
      } else {
        setComments(all);
      }

      setLoading(false);
    };
    loadData();
  }, [postId, highlightId]);

  // Scroll to highlighted comment after render
  useEffect(() => {
    if (!loading && highlightId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [loading, highlightId]);

  const handleDelete = async () => {
    const ok = await confirm("Voulez-vous vraiment supprimer cet article ?");
    if (!ok) return;
    await deletePost(postId);
    notify("Article supprimé", "success");
    navigate("/");
  };

  if (loading) return <p className="glass-panel detail-status">Chargement…</p>;
  if (!post) return <p className="glass-panel detail-status">Article introuvable</p>;

  return (
    <article className="post-detail">
      <div className="glass-panel post-detail__card">
        {post.image_url && (
        <img 
          src={`${import.meta.env.VITE_API_URL}${post.image_url}`}
          alt={post.title}
          className="post-card__image" 
        />
      )}
        <h1 className="page-title">{post.title}</h1>
        <p className="post-detail__meta">
          Par {post.author.username} — {formatDate(post.created_at)}
        </p>
        <div className="post-detail__content" dangerouslySetInnerHTML={{ __html: post.content }} />

        <div className="post-detail__toolbar">
          <LikeButton postId={postId} initialTotalLikes={post.total_likes} />
          {user?.id === post.author.id && (
            <div className="post-detail__actions">
              <Link className="btn-ghost" to={`/posts/${postId}/edit`}>Modifier</Link>
              <button type="button" className="btn-danger" onClick={handleDelete}>Supprimer</button>
            </div>
          )}
        </div>
      </div>

      <section className="glass-panel post-detail__comments">
        <h2>Commentaires ({comments.length})</h2>
        
        <CommentList
          postId={postId}
          comments={comments}
          highlightId={highlightId}
          highlightRef={highlightRef}
          onUpdated={(c) => setComments((prev) => prev.map((x) => (x.id === c.id ? c : x)))}
          onDeleted={(id) => setComments((prev) => prev.filter((x) => x.id !== id))}
        />
      </section>
    </article>
  );
};

export default PostDetail;

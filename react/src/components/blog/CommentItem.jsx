import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNotify } from "../../hooks/useNotify";
import { updateComment, deleteComment } from "../../api/comments.api";
import { formatDate } from "../../utils/formatDate";
import BaseButton from "../ui/BaseButton";
import "./CommentItem.css";

const CommentItem = ({ postId, comment, onUpdated, onDeleted, highlighted, highlightRef }) => {
  const { user } = useAuth();
  const { notify, confirm } = useNotify();
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(comment.content);
  const isOwner = user?.id === comment.author.id;

  const handleUpdate = async (e) => {
    e.preventDefault();
    const response = await updateComment(postId, comment.id, { content });
    onUpdated(response.data);
    setEditing(false);
    notify("Commentaire mis à jour", "success");
  };

  const handleDelete = async () => {
    const ok = await confirm("Voulez-vous vraiment supprimer ce commentaire ?");
    if (!ok) return;
    await deleteComment(postId, comment.id);
    onDeleted(comment.id);
    notify("Commentaire supprimé", "success");
  };

  if (editing) {
    return (
      <form className="comment-item comment-item--edit" onSubmit={handleUpdate}>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={3} />
        <div className="comment-item__actions">
          <BaseButton className="btn-primary" type="submit">Enregistrer</BaseButton>
          <BaseButton className="btn-ghost" type="button" onClick={() => setEditing(false)}>
            Annuler
          </BaseButton>
        </div>
      </form>
    );
  }

  return (
    <div
      ref={highlightRef}
      className={`comment-item${highlighted ? " comment-item--highlight" : ""}`}
    >
      <p className="comment-item__meta">
        {comment.author.username} — {formatDate(comment.created_at)}
      </p>
      <p className="comment-item__body">{comment.content}</p>
      {isOwner && (
        <div className="comment-item__actions">
          <button type="button" className="btn-ghost" onClick={() => setEditing(true)}>
            Modifier
          </button>
          <button type="button" className="btn-danger" onClick={handleDelete}>
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
};

export default CommentItem;

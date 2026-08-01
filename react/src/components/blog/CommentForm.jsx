import { useState } from "react";
import { createComment } from "../../api/comments.api";
import BaseButton from "../ui/BaseButton";
import "./CommentForm.css";

const CommentForm = ({ postId, onCommentAdded }) => {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    const response = await createComment(postId, { content });
    onCommentAdded(response.data);
    setContent("");
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Écrire un commentaire..."
        rows={3}
      />
      <BaseButton className="btn-primary" type="submit">
        Commenter
      </BaseButton>
    </form>
  );
};

export default CommentForm;

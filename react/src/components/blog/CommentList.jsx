import CommentItem from "./CommentItem";
import "./CommentList.css";

const CommentList = ({ postId, comments, onUpdated, onDeleted, highlightId, highlightRef }) => {
  if (comments.length === 0) {
    return <p className="comment-list__empty">Aucun commentaire pour l&apos;instant.</p>;
  }

  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          postId={postId}
          comment={comment}
          onUpdated={onUpdated}
          onDeleted={onDeleted}
          highlighted={comment.id === highlightId}
          highlightRef={comment.id === highlightId ? highlightRef : null}
        />
      ))}
    </div>
  );
};

export default CommentList;

import { useState } from "react";
import { toggleLike } from "../../api/likes.api";
import "./LikeButton.css";

const IconHeart = ({ filled }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const LikeButton = ({ postId, initialTotalLikes = 0 }) => {
  const [liked, setLiked] = useState(false);
  const [totalLikes, setTotalLikes] = useState(initialTotalLikes);

  const handleClick = async () => {
    const response = await toggleLike(postId);
    setLiked(response.data.liked);
    setTotalLikes(response.data.total_likes);
  };

  return (
    <button
      type="button"
      className={`like-button ${liked ? "like-button--active" : ""}`}
      onClick={handleClick}
      aria-label={liked ? "Retirer le like" : "Liker cet article"}
    >
      <IconHeart filled={liked} />
      <span>{totalLikes > 0 ? totalLikes : ""} {liked ? "Aimé" : "J'aime"}</span>
    </button>
  );
};

export default LikeButton;

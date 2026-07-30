from fastapi import HTTPException, status
from app.models.post import Post
from app.models.user import User

def can_modify_post(post: Post, user: User):
    if post.author_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Tu n'es pas l'auteur de ce post"
        )
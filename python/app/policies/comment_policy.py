from fastapi import HTTPException, status
from app.models.comment import Comment
from app.models.user import User

def can_modify_comment(comment: Comment, user: User):
    if comment.author_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Tu n'es pas l'auteur de ce commentaire"
        )
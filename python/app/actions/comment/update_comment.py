from sqlalchemy.orm import Session
from app.models.comment import Comment
from app.requests.comment_request import CommentUpdateRequest

def update_comment(comment: Comment, data: CommentUpdateRequest, db: Session) -> Comment:
    comment.content = data.content
    db.commit()
    db.refresh(comment)
    return comment
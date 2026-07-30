from sqlalchemy.orm import Session
from app.models.comment import Comment
from app.requests.comment_request import CommentCreateRequest

def create_comment(data: CommentCreateRequest, post_id: int, author_id: int, db: Session) -> Comment:
    new_comment = Comment(content=data.content, post_id=post_id, author_id=author_id)
    db.add(new_comment)
    db.commit()
    db.refresh(new_comment)
    return new_comment
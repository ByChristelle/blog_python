from sqlalchemy.orm import Session
from app.resources.comment_resource import CommentResource
from app.actions.comment.list_comments import list_comments

def list_comments_controller(post_id: int, db: Session) -> list[CommentResource]:
    comments = list_comments(post_id, db)
    return [CommentResource.model_validate(comment) for comment in comments]
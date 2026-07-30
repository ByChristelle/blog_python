from sqlalchemy.orm import Session
from app.models.user import User
from app.requests.comment_request import CommentCreateRequest
from app.resources.comment_resource import CommentResource
from app.actions.comment.create_comment import create_comment

def create_comment_controller(post_id: int, data: CommentCreateRequest, current_user: User, db: Session) -> CommentResource:
    comment = create_comment(data, post_id, current_user.id, db)
    return CommentResource.model_validate(comment)
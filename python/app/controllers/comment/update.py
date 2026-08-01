from sqlalchemy.orm import Session
from app.models.user import User
from app.requests.comment_request import CommentUpdateRequest
from app.resources.comment_resource import CommentResource
from app.actions.comment.get_comment_or_404 import get_comment_or_404
from app.actions.comment.update_comment import update_comment
from app.policies.comment_policy import can_modify_comment

def update_comment_controller(comment_id: int, data: CommentUpdateRequest, current_user: User, db: Session) -> CommentResource:
    comment = get_comment_or_404(comment_id, db)
    can_modify_comment(comment, current_user)
    updated = update_comment(comment, data, db)
    return CommentResource.model_validate(updated)
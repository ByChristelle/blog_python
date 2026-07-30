from sqlalchemy.orm import Session
from app.models.user import User
from app.actions.comment.get_comment_or_404 import get_comment_or_404
from app.actions.comment.delete_comment import delete_comment
from app.policies.comment_policy import can_modify_comment

def delete_comment_controller(comment_id: int, current_user: User, db: Session) -> dict:
    comment = get_comment_or_404(comment_id, db)
    can_modify_comment(comment, current_user)
    delete_comment(comment, db)
    return {"message": "Commentaire supprimé"}
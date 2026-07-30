from sqlalchemy.orm import Session
from app.models.user import User
from app.actions.post.get_post_or_404 import get_post_or_404
from app.actions.post.delete_post import delete_post
from app.policies.post_policy import can_modify_post

def delete_post_controller(post_id: int, current_user: User, db: Session) -> dict:
    post = get_post_or_404(post_id, db)
    can_modify_post(post, current_user)
    delete_post(post, db)
    return {"message": "Post supprimé"}
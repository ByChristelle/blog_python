from sqlalchemy.orm import Session
from app.models.user import User
from app.requests.post_request import PostUpdateRequest
from app.resources.post_resource import PostResource
from app.actions.post.get_post_or_404 import get_post_or_404
from app.actions.post.update_post import update_post
from app.policies.post_policy import can_modify_post

def update_post_controller(post_id: int, data: PostUpdateRequest, current_user: User, db: Session) -> PostResource:
    post = get_post_or_404(post_id, db)
    can_modify_post(post, current_user)
    updated = update_post(post, data, db)
    return PostResource.model_validate(updated)
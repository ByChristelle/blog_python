from sqlalchemy.orm import Session
from app.resources.post_resource import PostResource
from app.actions.post.get_post_or_404 import get_post_or_404

def get_post_controller(post_id: int, db: Session) -> PostResource:
    post = get_post_or_404(post_id, db)
    return PostResource.model_validate(post)
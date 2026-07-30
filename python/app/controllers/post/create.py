from sqlalchemy.orm import Session
from app.models.user import User
from app.requests.post_request import PostCreateRequest
from app.resources.post_resource import PostResource
from app.actions.post.create_post import create_post

def create_post_controller(data: PostCreateRequest, current_user: User, db: Session) -> PostResource:
    post = create_post(data, current_user.id, db)
    return PostResource.model_validate(post)
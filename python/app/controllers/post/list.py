from sqlalchemy.orm import Session
from app.resources.post_resource import PostResource
from app.actions.post.list_posts import list_posts

def list_posts_controller(db: Session) -> list[PostResource]:
    posts = list_posts(db)
    return [PostResource.model_validate(post) for post in posts]
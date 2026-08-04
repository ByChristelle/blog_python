from fastapi import APIRouter, UploadFile, File, Depends
from app.middlewares.auth_middleware import get_current_user
from app.models.user import User
from app.controllers.upload.upload_image import upload_image_controller

router = APIRouter(prefix="/upload", tags=["Upload"])

@router.post("/image")
def upload_image(file: UploadFile = File(...), current_user: User = Depends(get_current_user)):
    return upload_image_controller(file)
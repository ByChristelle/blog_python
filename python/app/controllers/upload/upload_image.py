from fastapi import UploadFile
from app.actions.upload.save_image import save_image

def upload_image_controller(file: UploadFile) -> dict:
    image_url = save_image(file)
    return {"image_url": image_url}
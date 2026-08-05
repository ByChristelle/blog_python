import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/posts.api";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import { useNotify } from "../hooks/useNotify";
import "./PostForm.css";
import RichTextEditor from "../components/ui/RichTextEditor";
import { uploadImage } from "../api/upload.api";

const CreatePost = () => {
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { notify } = useNotify();
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      let image_url = null;
      if (imageFile) {
        const uploadResponse = await uploadImage(imageFile);
        image_url = uploadResponse.data.image_url;
      }
      const response = await createPost({ ...formData, image_url });
      notify("Article publié", "success");
      navigate(`/posts/${response.data.id}`);
    } catch {
      setError("Erreur lors de la création de l'article");
      notify("Publication impossible", "error");
    }
  };

  // La fonction handleFileChange doit être déclarée seule dans le composant
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file); 
      setPreviewUrl(URL.createObjectURL(file)); 
    }
  };

  return (
    <form className="glass-panel post-form" onSubmit={handleSubmit}>
      <h1 className="page-title">Nouvel article</h1>
      <p className="page-subtitle">Partage une idée, une note, une histoire.</p>
      {error && <p className="form-error">{error}</p>}
      
      <BaseInput
        className="field-stack"
        label="Titre"
        name="title"
        value={formData.title}
        onChange={handleChange}
      />
      
      <div>
        <label>Contenu</label>
        <RichTextEditor
          value={formData.content}
          onChange={(content) => setFormData({ ...formData, content })}
        />
      </div>

      <div>
        <label htmlFor="image" className="file-label">Image (optionnel)</label>
        
        <div className="file-dropzone" onClick={() => document.getElementById('image').click()}>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          
          {previewUrl ? (
            <div className="preview-container">
              <img src={previewUrl} alt="Aperçu" className="image-preview" />
              <p className="file-name">{imageFile?.name}</p>
            </div>
          ) : (
            <>
              <svg className="camera-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://w3.org">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <p className="dropzone-text">
                <span className="highlight-text">Glissez une image ici</span> ou cliquez pour choisir un fichier
              </p>
            </>
          )}
        </div>
      </div>

      <BaseButton className="btn-primary" type="submit">
        Publier
      </BaseButton>
    </form>
  );
};

export default CreatePost;

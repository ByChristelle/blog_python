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
        <label htmlFor="image">Image (optionnel)</label>
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
      </div>
      <BaseButton className="btn-primary" type="submit">
        Publier
      </BaseButton>
    </form>
  );
};

export default CreatePost;


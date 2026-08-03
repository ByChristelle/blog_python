import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/posts.api";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import { useNotify } from "../hooks/useNotify";
import "./PostForm.css";

const CreatePost = () => {
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { notify } = useNotify();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
            const response = await createPost(formData);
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
      <div className="field-stack">
        <label htmlFor="content">Contenu</label>
        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows={10}
        />
      </div>
      <BaseButton className="btn-primary" type="submit">
        Publier
      </BaseButton>
    </form>
  );
};

export default CreatePost;


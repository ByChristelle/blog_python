import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost, updatePost } from "../api/posts.api";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import { useNotify } from "../hooks/useNotify";
import "./PostForm.css";

const EditPost = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { notify } = useNotify();
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPost = async () => {
      const response = await getPost(postId);
      setFormData({
        title: response.data.title,
        content: response.data.content,
      });
      setLoading(false);
    };
    loadPost();
  }, [postId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await updatePost(postId, formData);
      notify("Modifications enregistrées", "success");
      navigate(`/posts/${postId}`);
    } catch {
      setError("Erreur lors de la modification");
      notify("Impossible d'enregistrer", "error");
    }
  };

  if (loading) return <p className="glass-panel post-form">Chargement...</p>;

  return (
    <form className="glass-panel post-form" onSubmit={handleSubmit}>
      <h1 className="page-title">Modifier l&apos;article</h1>
      <p className="page-subtitle">Affine ton texte, puis enregistre.</p>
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
        Enregistrer
      </BaseButton>
    </form>
  );
};

export default EditPost;

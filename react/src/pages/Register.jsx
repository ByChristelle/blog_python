import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";

const Register = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(formData);
      navigate("/login");
    } catch {
      setError("Erreur lors de l'inscription (email déjà utilisé ?)");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Inscription</h1>
      {error && <p>{error}</p>}
      <BaseInput label="Nom d'utilisateur" name="username" value={formData.username} onChange={handleChange} />
      <BaseInput label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
      <BaseInput label="Mot de passe" name="password" type="password" value={formData.password} onChange={handleChange} />
      <BaseButton type="submit">S'inscrire</BaseButton>
      <p>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
    </form>
  );
};

export default Register;
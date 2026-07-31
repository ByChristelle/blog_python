import { useState } from "react";

import { useAuth } from "../hooks/useAuth";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(formData);
      navigate("/");
    } catch {
      setError("Email ou mot de passe incorrect");
    }
  };

  return (
      <form onSubmit={handleSubmit}>
      <h1>Connexion</h1>
      {error && <p>{error}</p>}
      <BaseInput label="Email" name="email" type="email" value={formData.email} onChange={handleChange} />
      <BaseInput label="Mot de passe" name="password" type="password" value={formData.password} onChange={handleChange} />
      <BaseButton type="submit">Se connecter</BaseButton>
        <p>Pas de compte ? <Link to="/register">S'inscrire</Link></p>
    </form>
  );
};

export default Login;
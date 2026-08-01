import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useNotify } from "../hooks/useNotify";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const { notify } = useNotify();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(formData);
      notify("Connexion réussie", "success");
      navigate("/");
    } catch {
      setError("Email ou mot de passe incorrect");
      notify("Identifiants incorrects", "error");
    }
  };

  return (
    <main className="login-page">
      <div className="login-page__veil" aria-hidden="true" />
      <form className="login-card" onSubmit={handleSubmit}>
        <p className="login-card__brand">Aurore</p>
        <h1 className="login-card__title">Connexion</h1>
        <p className="login-card__subtitle">
          Bienvenue — reprends ton fil d&apos;écriture.
        </p>
        {error && <p className="login-card__error">{error}</p>}
        <BaseInput
          className="login-field"
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        <BaseInput
          className="login-field"
          label="Mot de passe"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
        <BaseButton className="login-submit" type="submit">
          Se connecter
        </BaseButton>
        <p className="login-card__footer">
          Pas de compte ? <Link to="/register">S&apos;inscrire</Link>
        </p>
      </form>
    </main>
  );
};

export default Login;

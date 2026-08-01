import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useNotify } from "../hooks/useNotify";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const { notify } = useNotify();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(formData);
      notify("Compte créé. Vous pouvez vous connecter.", "success");
      navigate("/login");
    } catch {
      setError("Erreur lors de l'inscription (email déjà utilisé ?)");
      notify("Inscription impossible", "error");
    }
  };

  return (
    <main className="register-page">
      <div className="register-page__veil" aria-hidden="true" />
      <form className="register-card" onSubmit={handleSubmit}>
        <p className="register-card__brand">Aurore</p>
        <h1 className="register-card__title">Inscription</h1>
        <p className="register-card__subtitle">
          Crée ton espace et commence à écrire.
        </p>
        {error && <p className="register-card__error">{error}</p>}
        <BaseInput
          className="register-field"
          label="Nom d'utilisateur"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        <BaseInput
          className="register-field"
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        <BaseInput
          className="register-field"
          label="Mot de passe"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
        <BaseButton className="register-submit" type="submit">
          S&apos;inscrire
        </BaseButton>
        <p className="register-card__footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </form>
    </main>
  );
};

export default Register;

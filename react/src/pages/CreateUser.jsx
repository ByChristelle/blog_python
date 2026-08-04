import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../api/user.api";
import BaseInput from "../components/ui/BaseInput";
import BaseButton from "../components/ui/BaseButton";
import { useNotify } from "../hooks/useNotify";
import "./PostForm.css";


const CreateUser = () => {
    // 1. CORRIGÉ : Utiliser 'password' au lieu de 'hashed_password'
    const [formData, setFormData] = useState({ 
        username: "", 
        email: "",
        password: "" 
    });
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
            const response = await createUser(formData);
            notify("Utilisateur créé", "success");
            navigate(`/admin/users`);
        } catch {
            setError("Erreur lors de l'enregistrement de l'utilisateur");
            notify("Création impossible", "error");
        }
    };

    return (
        <form className="glass-panel post-form" onSubmit={handleSubmit}>
            <h1 className="page-title">Nouvel utilisateur</h1>
            
            {error && <p className="form-error" style={{color: 'red'}}>{error}</p>}

            <BaseInput
                className="field-stack"
                label="Nom d'utilisateur"
                name="username"
                value={formData.username}
                onChange={handleChange}
            />

            <BaseInput
                className="field-stack"
                label="Adresse Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
            />

            {/* 2 & 3. CORRIGÉ : L'attribut name doit valoir "password" et le type "password" masque la saisie */}
            <BaseInput
                className="field-stack"
                label="Mot de passe"
                name="password"
                type="password" 
                value={formData.password}
                onChange={handleChange}
            />
            
            <BaseButton className="btn-primary" type="submit">
                Enregistrer
            </BaseButton>
        </form>
    );
};

export default CreateUser;

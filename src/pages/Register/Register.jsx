import "./Register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { toast } from "react-toastify";

export default function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        email: "",
        role: "AGENT",
        password: ""
    });

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await authService.register(formData);

            toast.success("Compte créé avec succès.");

            navigate("/login");

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Erreur lors de l'inscription"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="register">

            <form
                className="register-form"
                onSubmit={handleSubmit}
            >

                <h2>Créer un compte</h2>

                <input
                    type="text"
                    name="nom"
                    placeholder="Nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="prenom"
                    placeholder="Prénom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >

                    <option value="ADMIN">ADMIN</option>
                    <option value="MANAGER">MANAGER</option>
                    <option value="AGENT">AGENT</option>

                </select>

                <input
                    type="password"
                    name="password"
                    placeholder="Mot de passe"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading ? "Création..." : "S'inscrire"}

                </button>

                <p>

                    Vous avez déjà un compte ?

                    <Link to="/login">
                        Se connecter
                    </Link>

                </p>

            </form>

        </div>

    );

}
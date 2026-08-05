import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { toast } from "react-toastify";

export default function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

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

            const response = await authService.login(formData);

            const data = response.data;

            localStorage.setItem("token", data.token);
            localStorage.setItem("userId", data.userId);
            localStorage.setItem("nom", data.nom);
            localStorage.setItem("prenom", data.prenom);
            localStorage.setItem("email", data.email);
            localStorage.setItem("role", data.role);

            toast.success("Connexion réussie");

            navigate("/dashboard");

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Email ou mot de passe incorrect"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login">

            <form
                className="login-form"
                onSubmit={handleSubmit}
            >

                <h2>Connexion</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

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
                    {loading ? "Connexion..." : "Se connecter"}
                </button>

                <p>

                    Vous n'avez pas de compte ?

                    <Link to="/register">
                        S'inscrire
                    </Link>

                </p>

            </form>

        </div>

    );

}
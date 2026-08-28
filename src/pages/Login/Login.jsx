import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    email: yup
        .string()
        .email("Email invalide")
        .required("L'email est obligatoire"),

    password: yup
        .string()
        .min(4, "Le mot de passe doit contenir au moins 8 caractères")
        .required("Le mot de passe est obligatoire")
});

export default function Login() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {

        authService.login(data)

            .then((response) => {

                const data = response.data;

                localStorage.setItem("token", data.token);
                localStorage.setItem("userId", data.userId);
                localStorage.setItem("nom", data.nom);
                localStorage.setItem("prenom", data.prenom);
                localStorage.setItem("email", data.email);
                localStorage.setItem("role", data.role);

                navigate("/dashboard");

            })

            .catch((error) => {

                console.log(error);

                alert("Email ou mot de passe incorrect");

            });
    };

    return (

        <div className="login">

            <form
                className="login-form"
                onSubmit={handleSubmit(onSubmit)}
            >

                <h2>Connexion</h2>

                <input
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                />

                {errors.email && (
                    <p>{errors.email.message}</p>
                )}

                <input
                    type="password"
                    placeholder="Mot de passe"
                    {...register("password")}
                />

                {errors.password && (
                    <p>{errors.password.message}</p>
                )}

                <button type="submit">
                    Se connecter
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

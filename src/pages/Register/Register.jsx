import "./Register.css";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    nom: yup
        .string()
        .required("Le nom est obligatoire"),

    prenom: yup
        .string()
        .required("Le prénom est obligatoire"),

    email: yup
        .string()
        .email("Email invalide")
        .required("L'email est obligatoire"),

    role: yup
        .string()
        .required("Le rôle est obligatoire"),

    password: yup
        .string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères")
        .required("Le mot de passe est obligatoire")
});

export default function Register() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            nom: "",
            prenom: "",
            email: "",
            role: "AGENT",
            password: ""
        }
    });

    const onSubmit = (data) => {

        authService.register(data)

            .then(() => {

                alert("Compte créé avec succès");

                navigate("/login");

            })

            .catch((error) => {

                console.log(error);

                alert("Erreur lors de l'inscription");

            });
    };

    return (

        <div className="register">

            <form
                className="register-form"
                onSubmit={handleSubmit(onSubmit)}
            >

                <h2>Créer un compte</h2>


                <input
                    type="text"
                    placeholder="Nom"
                    {...register("nom")}
                />

                {errors.nom && (
                    <p>{errors.nom.message}</p>
                )}


                <input
                    type="text"
                    placeholder="Prénom"
                    {...register("prenom")}
                />

                {errors.prenom && (
                    <p>{errors.prenom.message}</p>
                )}


                <input
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                />

                {errors.email && (
                    <p>{errors.email.message}</p>
                )}


                <select {...register("role")}>

                    <option value="AGENT">
                        AGENT
                    </option>

                    <option value="MANAGER">
                        MANAGER
                    </option>

                </select>

                {errors.role && (
                    <p>{errors.role.message}</p>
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
                    S'inscrire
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

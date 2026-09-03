import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, Mail, ShieldCheck, Truck } from "lucide-react";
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
            <section className="login-brand-panel">
                <Link to="/" className="login-brand"><span><Truck size={18} /></span>LogiTrack<i>.</i></Link>
                <div className="login-brand-copy">
                    <p className="login-kicker">LOGISTICS MANAGEMENT PLATFORM</p>
                    <h1>Une vision claire de vos opérations.</h1>
                    <p>Centralisez vos clients, vos produits et vos commandes dans un espace de travail conçu pour avancer sereinement.</p>
                </div>
                <div className="login-brand-stat"><ShieldCheck size={17}/><span><strong>Données sécurisées</strong><small>Accès réservé à votre équipe</small></span></div>
            </section>
            <section className="login-content">
                <Link to="/" className="login-back"><ArrowLeft size={15}/> Retour à l’accueil</Link>
                <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="login-heading"><p>ESPACE CLIENT</p><h2>Bienvenue.</h2><span>Connectez-vous pour accéder à votre espace de gestion.</span></div>
                    <label htmlFor="email"><span>Adresse email</span><div><Mail size={16}/><input id="email" type="email" placeholder="vous@entreprise.com" {...register("email")} /></div></label>
                    {errors.email && <p className="form-error">{errors.email.message}</p>}
                    <label htmlFor="password"><span>Mot de passe</span><div><LockKeyhole size={16}/><input id="password" type="password" placeholder="••••••••" {...register("password")} /></div></label>
                    {errors.password && <p className="form-error">{errors.password.message}</p>}
                    <button type="submit">Se connecter</button>
                    <p className="login-note"><ShieldCheck size={14}/>Connexion sécurisée à votre espace LogiTrack</p>
                </form>
            </section>
        </div>
    );
}

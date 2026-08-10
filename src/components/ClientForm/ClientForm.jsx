import "./ClientForm.css";
import clientService from "../../services/clientService";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    nom: yup
        .string()
        .required("Le nom est obligatoire"),

    email: yup
        .string()
        .email("Email invalide")
        .required("L'email est obligatoire"),

    telefone: yup
        .string()
        .required("Le téléphone est obligatoire"),

    ville: yup
        .string()
        .required("La ville est obligatoire")
});

export default function ClientForm({ onClose, onSuccess }) {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {

        clientService.create(data)

            .then(() => {

                onSuccess();

            })

            .catch((error) => {

                console.log(error);

            });
    };

    return (

        <div className="modal-content">

            <h2>Ajouter Client</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <input
                    type="text"
                    placeholder="Nom"
                    {...register("nom")}
                />

                {errors.nom && (
                    <p>{errors.nom.message}</p>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    {...register("email")}
                />

                {errors.email && (
                    <p>{errors.email.message}</p>
                )}

                <input
                    type="text"
                    placeholder="Téléphone"
                    {...register("telefone")}
                />

                {errors.telefone && (
                    <p>{errors.telefone.message}</p>
                )}

                <input
                    type="text"
                    placeholder="Ville"
                    {...register("ville")}
                />

                {errors.ville && (
                    <p>{errors.ville.message}</p>
                )}

                <div className="buttons">

                    <button type="submit">
                        Ajouter
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                    >
                        Annuler
                    </button>

                </div>

            </form>

        </div>
    );
}
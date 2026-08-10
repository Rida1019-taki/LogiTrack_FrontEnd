import "./ProductForm.css";
import productService from "../../services/productService";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    nom: yup
        .string()
        .required("Le nom est obligatoire"),

    categorie: yup
        .string()
        .required("La catégorie est obligatoire"),

    prix: yup
        .number()
        .typeError("Le prix doit être un nombre")
        .positive("Le prix doit être supérieur à 0")
        .required("Le prix est obligatoire"),

    quantity: yup
        .number()
        .typeError("Le stock doit être un nombre")
        .min(0, "Le stock ne peut pas être négatif")
        .required("Le stock est obligatoire")
});

export default function ProductForm({ onClose, onSuccess }) {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {

        productService.create(data)

            .then(() => {

                onSuccess();

            })

            .catch((error) => {

                console.log(error);

            });
    };

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>Ajouter Produit</h2>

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
                        type="text"
                        placeholder="Catégorie"
                        {...register("categorie")}
                    />

                    {errors.categorie && (
                        <p>{errors.categorie.message}</p>
                    )}

                    <input
                        type="number"
                        placeholder="Prix"
                        {...register("prix")}
                    />

                    {errors.prix && (
                        <p>{errors.prix.message}</p>
                    )}

                    <input
                        type="number"
                        placeholder="Stock"
                        {...register("quantity")}
                    />

                    {errors.quantity && (
                        <p>{errors.quantity.message}</p>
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

        </div>
    );
}
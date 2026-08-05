import { useEffect, useState } from "react";
import "./ClientForm.css";
import clientService from "../../services/clientService";

export default function ClientForm({ client, onClose, onSuccess }) {

    const [formData, setFormData] = useState({
        nom: "",
        email: "",
        telefone: "",
        ville: ""
    });

    useEffect(() => {

        if (client && client.id) {

            setFormData({
                nom: client.nom,
                email: client.email,
                telefone: client.telefone,
                ville: client.ville
            });

        }

    }, [client]);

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

            if (client && client.id) {

                await clientService.update(client.id, formData);

            } else {

                await clientService.create(formData);

            }

            onSuccess();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="modal">

            <div className="modal-content">

                <h2>

                    {client && client.id ? "Modifier Client" : "Ajouter Client"}

                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="nom"
                        placeholder="Nom"
                        value={formData.nom}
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

                    <input
                        type="text"
                        name="telefone"
                        placeholder="Téléphone"
                        value={formData.telefone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="ville"
                        placeholder="Ville"
                        value={formData.ville}
                        onChange={handleChange}
                        required
                    />

                    <div className="buttons">

                        <button type="submit">

                            {client && client.id ? "Modifier" : "Ajouter"}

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
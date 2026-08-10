import "./ClientDetails.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import clientService from "../../services/clientService";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

export default function ClientDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [client, setClient] = useState(null);

    useEffect(() => {

        loadClient();

    }, []);

    const loadClient = () => {

        clientService.getById(id)

            .then((response) => {

                setClient(response.data);

            })

            .catch((error) => {

                console.log(error);
                
            });
    };

    if (!client) {

        return <h2>Chargement...</h2>;

    }

    return (

        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <div className="details">

                    <h2>Détails du Client</h2>

                    <div className="card">

                        <p><strong>ID :</strong> {client.id}</p>

                        <p><strong>Nom :</strong> {client.nom}</p>

                        <p><strong>Email :</strong> {client.email}</p>

                        <p><strong>Téléphone :</strong> {client.telefone}</p>

                        <p><strong>Ville :</strong> {client.ville}</p>

                        <button
                            onClick={() => navigate("/clients")}
                        >
                            Retour
                        </button>

                    </div>

                </div>

            </div>

        </>

    );

}
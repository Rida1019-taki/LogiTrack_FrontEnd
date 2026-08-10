import { Link } from "react-router-dom";
import { useState } from "react";

import clientService from "../../services/clientService";
import ConfirmDialog from "../../components/ConfirmDialog/ConfirmDialog";

import "./ClientList.css";

export default function ClientList({
    clients,
    onEdit,
    onRefresh
}) {

    const role = localStorage.getItem("role");

    const [clientToDelete, setClientToDelete] = useState(null);


    const deleteClient = (client) => {

        setClientToDelete(client);

    };


    const confirmDelete = () => {

        clientService.delete(clientToDelete.id)

            .then(() => {

                onRefresh();

                setClientToDelete(null);

            })

            .catch((error) => {

                console.log(
                    "Erreur lors de la suppression :",
                    error
                );

            });

    };


    const cancelDelete = () => {

        setClientToDelete(null);

    };


    return (
        <>
            <div className="table-container">

                <table className="client-table">

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Nom</th>

                            <th>Email</th>

                            <th>Téléphone</th>

                            <th>Ville</th>

                            <th>Actions</th>

                        </tr>

                    </thead>


                    <tbody>

                        {clients.length > 0 ? (

                            clients.map((client) => (

                                <tr key={client.id}>

                                    <td>
                                        {client.id}
                                    </td>

                                    <td>
                                        {client.nom}
                                    </td>

                                    <td>
                                        {client.email}
                                    </td>

                                    <td>
                                        {client.telefone}
                                    </td>

                                    <td>
                                        {client.ville}
                                    </td>


                                    <td className="actions">

                                        <Link
                                            to={`/clients/${client.id}`}
                                            className="btn-view"
                                        >
                                            Voir
                                        </Link>


                                        {(role === "ADMIN" ||
                                            role === "MANAGER") && (

                                            <button
                                                className="btn-edit"
                                                onClick={() =>
                                                    onEdit(client)
                                                }
                                            >
                                                Modifier
                                            </button>

                                        )}


                                        {role === "ADMIN" && (

                                            <button
                                                className="btn-delete"
                                                onClick={() =>
                                                    deleteClient(client)
                                                }
                                            >
                                                Supprimer
                                            </button>

                                        )}

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="6"
                                    className="empty"
                                >
                                    Aucun client trouvé.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>


            {clientToDelete && (

                <ConfirmDialog

                    message={
                        `Voulez-vous vraiment supprimer le client "${clientToDelete.nom}" ?`
                    }

                    onConfirm={confirmDelete}

                    onCancel={cancelDelete}

                />

            )}

        </>
    );
}
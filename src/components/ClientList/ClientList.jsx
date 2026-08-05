import { Link } from "react-router-dom";
import clientService from "../../services/clientService";
import "./ClientList.css";

export default function ClientList({ clients, onEdit, onRefresh }) {

    const role = localStorage.getItem("role");

    const deleteClient = async (id) => {

        if (!window.confirm("Supprimer ce client ?")) return;

        try {

            await clientService.delete(id);

            onRefresh();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <table className="table">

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

            {clients.map(client => (

                <tr key={client.id}>

                    <td>{client.id}</td>

                    <td>{client.nom}</td>

                    <td>{client.email}</td>

                    <td>{client.telefone}</td>

                    <td>{client.ville}</td>

                    <td>

                        <Link to={`/clients/${client.id}`}>

                            Voir

                        </Link>

                        {(role === "ADMIN" || role === "MANAGER") && (

                            <button
                                onClick={() => onEdit(client)}
                            >
                                Modifier
                            </button>

                        )}

                        {role === "ADMIN" && (

                            <button
                                className="delete"
                                onClick={() => deleteClient(client.id)}
                            >
                                Supprimer
                            </button>

                        )}

                    </td>

                </tr>

            ))}

            </tbody>

        </table>

    );

}
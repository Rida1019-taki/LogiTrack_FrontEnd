import "./ClientList.css";

export default function ClientList({ clients }) {
    return (
        <table className="client-table">

            <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
            </tr>
            </thead>

            <tbody>

            {clients.map((client) => (

                <tr key={client.id}>

                    <td>{client.name}</td>

                    <td>{client.email}</td>

                    <td>{client.phone}</td>

                    <td>

                        <button>View</button>

                        <button>Edit</button>

                        <button>Delete</button>

                    </td>

                </tr>

            ))}

            </tbody>

        </table>
    );
}
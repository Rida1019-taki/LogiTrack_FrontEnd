import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Loader from "../../components/Loader/Loader";
import userService from "../../services/userService"; 

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await userService.getAll();
            setUsers(response.data.content || response.data || []);
        } catch (err) {
            console.error("Erreur chargement utilisateurs:", err);
            setError("Impossible de charger la liste des utilisateurs.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <>
            <Navbar />
            <div className="layout">
                <Sidebar />
                <main className="content">
                    <div className="top">
                        <h2>Gestion des Utilisateurs</h2>
                    </div>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <div className="table-container">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nom / Username</th>
                                    <th>Email</th>
                                    <th>Rôle</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.length > 0 ? (
                                    users.map((user) => (
                                        <tr key={user.id || user.idUser}>
                                            <td>#{user.id || user.idUser}</td>
                                            <td>{user.username || user.nom || "N/A"}</td>
                                            <td>{user.email || "N/A"}</td>
                                            <td>
                                                <span className="badge-role">
                                                    {user.role || user.roles?.[0] || "USER"}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: "center" }}>
                                            Aucun utilisateur trouvé.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </main>
            </div>
        </>
    );
}
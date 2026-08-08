import "./Clients.css";
import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import ClientList from "../../components/ClientList/ClientList";
import ClientForm from "../../components/ClientForm/ClientForm";
import SearchBar from "../../components/SearchBar/SearchBar";
import Pagination from "../../components/Pagination/Pagination";

import clientService from "../../services/clientService";

export default function Clients() {
    const [clients, setClients] = useState([]);
    const [page, setPage] = useState(0);
    const [size] = useState(5);
    const [totalPages, setTotalPages] = useState(0);
    const [search, setSearch] = useState("");
    const [client, setClient] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");

    const loadClients = async () => {
        try {
            const response = await clientService.getAll(
                page,
                size,
                sortOrder
            );

            setClients(response.data.content || []);
            setTotalPages(response.data.totalPages || 0);
        } catch (error) {
            console.error("Erreur lors du chargement des clients :", error);
        }
    };

    useEffect(() => {
        loadClients();
    }, [page, size, sortOrder]);

    const handleSearch = async () => {
        if (search.trim() === "") {
            setPage(0);
            loadClients();
            return;
        }

        try {
            const response = await clientService.search(search);
            setClients(response.data || []);
            setTotalPages(0);
        } catch (error) {
            console.error("Erreur lors de la recherche :", error);
        }
    };

    const handleSortChange = (e) => {
        setSortOrder(e.target.value);
        setPage(0);
    };

    return (
        <>
            <Navbar />

            <div className="layout">
                <Sidebar />

                <main className="content">
                    <div className="page">

                        <div className="top">

                            <SearchBar
                                value={search}
                                onChange={setSearch}
                                onSearch={handleSearch}
                            />

                            <select
                                className="sort-select"
                                value={sortOrder}
                                onChange={handleSortChange}
                            >
                                <option value="asc">
                                    Nom : A → Z
                                </option>

                                <option value="desc">
                                    Nom : Z → A
                                </option>
                            </select>

                            <button
                                className="btn-add"
                                onClick={() => setClient({})}
                            >
                                <span className="plus-icon">+</span>
                                Ajouter
                            </button>

                        </div>

                        <ClientList
                            clients={clients}
                            onRefresh={loadClients}
                            onEdit={setClient}
                        />

                        {totalPages > 0 && (
                            <Pagination
                                page={page}
                                totalPages={totalPages}
                                onPageChange={setPage}
                            />
                        )}

                        {client !== null && (
                            <div className="modal-overlay">
                                <div className="modal">

                                    <ClientForm
                                        client={client}
                                        onClose={() => setClient(null)}
                                        onSuccess={() => {
                                            setClient(null);
                                            loadClients();
                                        }}
                                    />

                                </div>
                            </div>
                        )}

                    </div>
                </main>
            </div>
        </>
    );
}
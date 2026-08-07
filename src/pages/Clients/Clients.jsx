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
    const [size, setSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);
    const [search, setSearch] = useState("");
    const [client, setClient] = useState(null);

    const loadClients = async () => {
        try {
            const response = await clientService.getAll(page, size);
            setClients(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadClients();
    }, [page, size]);

    const handleSearch = async () => {
        if (search === "") {
            loadClients();
            return;
        }
        try {
            const response = await clientService.search(search);
            setClients(response.data);
        } catch (error) {
            console.error(error);
        }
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

                            <button className="btn-add" onClick={() => setClient({})}>
                                <span className="plus-icon">+</span> Ajouter
                            </button>
                        </div>

                        <ClientList
                            clients={clients}
                            onRefresh={loadClients}
                            onEdit={setClient}
                        />

                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />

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
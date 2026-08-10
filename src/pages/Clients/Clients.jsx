import "./Clients.css";
import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import ClientList from "../../components/ClientList/ClientList";
import AddClientForm from "../../components/ClientForm/ClientForm";
import ClientEditForm from "../../components/ClientForm/ClientEditForm";

import SearchBar from "../../components/SearchBar/SearchBar";
import Pagination from "../../components/Pagination/Pagination";

import clientService from "../../services/clientService";

export default function Clients() {

    const [clients, setClients] = useState([]);

    const [page, setPage] = useState(0);

    const [size] = useState(5);

    const [totalPages, setTotalPages] = useState(0);

    const [search, setSearch] = useState("");

    const [clientToEdit, setClientToEdit] = useState(null);

    const [showAddForm, setShowAddForm] = useState(false);

    const [sortOrder, setSortOrder] = useState("asc");

    const userRole = localStorage.getItem("role");


    const loadClients = () => {

        clientService.getAll(page, size, sortOrder)

            .then((response) => {

                setClients(
                    response.data.content 
                );

                setTotalPages(
                    response.data.totalPages 
                );

            })

            .catch((error) => {

                console.log(
                    "Erreur lors du chargement des clients :",
                    error
                );

            });
    };


    useEffect(() => {

        if (search === "") {

            loadClients();

        }

    }, [page, sortOrder]);


    const handleSearch = () => {

        if (search.trim() === "") {

            setPage(0);

            loadClients();

            return;
        }


        clientService.search(search)

            .then((response) => {

                setClients(
                    response.data || []
                );

                setTotalPages(0);

            })

            .catch((error) => {

                console.log(
                    "Erreur lors de la recherche :",
                    error
                );

            });
    };


    const handleSortChange = (e) => {

        setSortOrder(e.target.value);

        setPage(0);

    };


    const handleAddSuccess = () => {

        setShowAddForm(false);

        loadClients();

    };


    const handleEditSuccess = () => {

        setClientToEdit(null);

        loadClients();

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
                                placeholder="Rechercher un client..."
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


                            {(userRole === "ADMIN" ||
                                userRole === "MANAGER") && (

                                <button
                                    className="btn-add"
                                    onClick={() =>
                                        setShowAddForm(true)
                                    }
                                >
                                    <span className="plus-icon">
                                        +
                                    </span>

                                    Ajouter
                                </button>

                            )}

                        </div>


                        <ClientList
                            clients={clients}
                            onRefresh={loadClients}
                            onEdit={setClientToEdit}
                        />


                        {totalPages > 0 &&
                            search.trim() === "" && (

                            <Pagination
                                page={page}
                                totalPages={totalPages}
                                onPageChange={setPage}
                            />

                        )}


                        {showAddForm && (

                            <div className="modal-overlay">

                                <div className="modal">

                                    <AddClientForm

                                        onClose={() =>
                                            setShowAddForm(false)
                                        }

                                        onSuccess={
                                            handleAddSuccess
                                        }

                                    />

                                </div>

                            </div>

                        )}


                        {clientToEdit && (

                            <div className="modal-overlay">

                                <div className="modal">

                                    <ClientEditForm

                                        client={clientToEdit}

                                        onClose={() =>
                                            setClientToEdit(null)
                                        }

                                        onSuccess={
                                            handleEditSuccess
                                        }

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
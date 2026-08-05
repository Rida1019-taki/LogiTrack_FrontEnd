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

    const [clients,setClients]=useState([]);

    const [page,setPage]=useState(0);

    const [size,setSize]=useState(5);

    const [totalPages,setTotalPages]=useState(0);

    const [search,setSearch]=useState("");

    const [client,setClient]=useState(null);

    const loadClients=async()=>{

        const response=await clientService.getAll(page,size);

        setClients(response.data.content);

        setTotalPages(response.data.totalPages);

    };

    useEffect(()=>{

        loadClients();

    },[page,size]);

    const handleSearch=async()=>{

        if(search===""){

            loadClients();

            return;

        }

        const response=await clientService.search(search);

        setClients(response.data);

    }

    return(

        <>
            <Navbar/>

            <div className="layout">

                <Sidebar/>

                <main className="content">

                    <div className="top">

                        <SearchBar
                            value={search}
                            onChange={setSearch}
                            onSearch={handleSearch}
                        />

                        <button
                            onClick={()=>setClient({})}
                        >
                            Ajouter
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

                    {client!==null&&(

                        <ClientForm
                            client={client}
                            onClose={()=>setClient(null)}
                            onSuccess={()=>{
                                setClient(null);
                                loadClients();
                            }}
                        />

                    )}

                </main>

            </div>

        </>

    );

}
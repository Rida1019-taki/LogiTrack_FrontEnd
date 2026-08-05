import "./Orders.css";
import { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import OrderList from "../../components/OrderList/OrderList";
import OrderForm from "../../components/OrderForm/OrderForm";
import Pagination from "../../components/Pagination/Pagination";
import StatusFilter from "../../components/StatusFilter/StatusFilter";

import orderService from "../../services/orderService";

export default function Orders() {

    const [orders, setOrders] = useState([]);

    const [page, setPage] = useState(0);

    const [size, setSize] = useState(5);

    const [totalPages, setTotalPages] = useState(0);

    const [status, setStatus] = useState("");

    const [order, setOrder] = useState(null);

    useEffect(() => {

        loadOrders();

    }, [page, size]);

    const loadOrders = async () => {

        try {

            const response = await orderService.getAll(page, size);

            setOrders(response.data.content);

            setTotalPages(response.data.totalPages);

        } catch (error) {

            console.log(error);

        }

    };

    const filterStatus = async () => {

        if (status === "") {

            loadOrders();

            return;

        }

        try {

            const response = await orderService.getByStatus(status);

            setOrders(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <div className="top">

                        <StatusFilter

                            value={status}

                            onChange={setStatus}

                            onFilter={filterStatus}

                        />

                        <button onClick={() => setOrder({})}>

                            Nouvelle Commande

                        </button>

                    </div>

                    <OrderList

                        orders={orders}

                        onRefresh={loadOrders}

                        onEdit={setOrder}

                    />

                    <Pagination

                        page={page}

                        totalPages={totalPages}

                        onPageChange={setPage}

                    />

                    {

                        order !== null &&

                        <OrderForm

                            order={order}

                            onClose={() => setOrder(null)}

                            onSuccess={() => {

                                setOrder(null);

                                loadOrders();

                            }}

                        />

                    }

                </main>

            </div>

        </>

    );

}
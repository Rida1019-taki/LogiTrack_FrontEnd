import { useState } from "react";
import "./OrderForm.css";

export default function OrderForm({
                                      clients = [],
                                      products = [],
                                      onSubmit,
                                  }) {

    const [order, setOrder] = useState({
        clientId: "",
        productId: "",
        quantity: 1,
        status: "EN_ATTENTE",
    });

    const handleChange = (e) => {
        setOrder({
            ...order,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(order);
    };

    return (
        <form className="order-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label>Client</label>

                <select
                    name="clientId"
                    value={order.clientId}
                    onChange={handleChange}
                >
                    <option value="">Choose Client</option>

                    {clients.map(client => (
                        <option key={client.id} value={client.id}>
                            {client.firstName} {client.lastName}
                        </option>
                    ))}
                </select>

            </div>

            <div className="form-group">
                <label>Product</label>

                <select
                    name="productId"
                    value={order.productId}
                    onChange={handleChange}
                >
                    <option value="">Choose Product</option>

                    {products.map(product => (
                        <option key={product.id} value={product.id}>
                            {product.name}
                        </option>
                    ))}
                </select>

            </div>

            <div className="form-group">
                <label>Quantity</label>

                <input
                    type="number"
                    name="quantity"
                    value={order.quantity}
                    onChange={handleChange}
                />

            </div>

            <div className="form-group">

                <label>Status</label>

                <select
                    name="status"
                    value={order.status}
                    onChange={handleChange}
                >
                    <option value="EN_ATTENTE">En attente</option>
                    <option value="EXPEDIEE">Expédiée</option>
                    <option value="LIVREE">Livrée</option>
                </select>

            </div>

            <button type="submit">
                Save Order
            </button>

        </form>
    );
}
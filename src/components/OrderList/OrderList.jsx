import "./OrderList.css";

export default function OrderList({ orders }) {

    return (

        <table className="order-table">

            <thead>

            <tr>

                <th>Client</th>

                <th>Status</th>

                <th>Total</th>

                <th>Date</th>

                <th>Actions</th>

            </tr>

            </thead>

            <tbody>

            {orders.map(order => (

                <tr key={order.id}>

                    <td>{order.client}</td>

                    <td>{order.status}</td>

                    <td>{order.total} €</td>

                    <td>{order.date}</td>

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
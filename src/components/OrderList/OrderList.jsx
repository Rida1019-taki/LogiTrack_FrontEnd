import "./OrderList.css";
import orderService from "../../services/orderService";

export default function OrderList({ orders = [], onRefresh }) {

    const handleStatusChange = (orderId, newStatus) => {

        orderService
            .updateStatus(orderId, newStatus)
            .then(() => {

                if (onRefresh) {
                    onRefresh();
                }

            })
            .catch((error) => {

                console.log(
                    "Erreur lors de la modification du statut :",
                    error
                );

            });
    };


    return (
        <table className="order-table">

            <thead>

                <tr>
                    <th>ID</th>
                    <th>Client</th>
                    <th>Statut</th>
                    <th>Date</th>
                    <th>Produits</th>
                </tr>

            </thead>


            <tbody>

                {orders.length > 0 ? (

                    orders.map((order) => (

                        <tr key={order.idCommande}>

                            <td>
                                {order.idCommande}
                            </td>


                            <td>
                                {order.clientNom}
                            </td>


                            <td>


                                    <select
                                    value={order.statut}
                                    onChange={(e) =>
                                        handleStatusChange(
                                            order.idCommande,
                                            e.target.value
                                        )
                                    }
                                >

                                    <option value="EN_ATTENTE">
                                        EN_ATTENTE
                                    </option>

                                    <option value="EXPEDIEE">
                                        EXPEDIEE
                                    </option>

                                    <option value="LIVREE">
                                        LIVREE
                                    </option>

                                    <option value="ANNULEE">
                                        ANNULEE
                                    </option>

                                </select>


                            </td>


                            <td>
                                {order.dateCommande}
                            </td>


                            <td>

                                {order.ligneCommanden &&
                                    order.ligneCommanden.map((ligne) => (

                                        <div
                                            key={
                                                ligne.idLigneCommande ||
                                                ligne.produitId
                                            }
                                        >
                                            {ligne.produitNom}
                                            {" × "}
                                            {ligne.quantity}
                                        </div>

                                    ))}

                            </td>

                        </tr>

                    ))

                ) : (

                    <tr>

                        <td colSpan="5">
                            Aucune commande trouvée.
                        </td>

                    </tr>

                )}

            </tbody>

        </table>
    );
}
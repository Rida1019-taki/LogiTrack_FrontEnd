import "./OrderList.css";
import commandeService from "../../services/orderService";

export default function OrderList({ orders = [], onRefresh }) {

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await commandeService.updateStatus(orderId, newStatus);
            if (onRefresh) {
                onRefresh(); 
            }
        } catch (error) {
            console.error("Erreur lors de la modification du statut :", error);
        }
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
                {orders.map((order) => (
                    <tr key={order.idCommande}>
                        <td>{order.idCommande}</td>

                        <td>{order.clientNom}</td>

                        <td>
                            <select
                                value={order.statut}
                                onChange={(e) => handleStatusChange(order.idCommande, e.target.value)}
                                className={`statut-select ${order.statut?.toLowerCase()}`}
                            >
                                <option value="EN_ATTENTE">EN_ATTENTE</option>
                                <option value="EXPEDIEE">EXPEDIEE</option>
                                <option value="LIVREE">LIVREE</option>
                                <option value="ANNULEE">ANNULEE</option>
                            </select>
                        </td>

                        <td>{order.dateCommande}</td>

                        <td>
                            {order.ligneCommanden?.map((ligne) => (
                                <div key={ligne.idLigneCommande ?? ligne.produitId}>
                                    {ligne.produitNom} × {ligne.quantity}
                                </div>
                            ))}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
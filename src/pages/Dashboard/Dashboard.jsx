import { useEffect, useState } from "react";
import DashboardCard from "../../components/DashboardCard/DashboardCard";
import dashboardService from "../../services/dashboardService";

export default function Dashboard() {

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const response = await dashboardService.getDashboard();
            setStats(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div>

            <DashboardCard
                title="Clients"
                value={stats.clients}
            />

            <DashboardCard
                title="Products"
                value={stats.products}
            />

            <DashboardCard
                title="Orders"
                value={stats.orders}
            />

            <DashboardCard
                title="Pending Orders"
                value={stats.pendingOrders}
            />

        </div>
    );
}
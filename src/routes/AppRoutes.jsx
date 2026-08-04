import {Routes, Route} from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";


export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>
        </Routes>
    );
}
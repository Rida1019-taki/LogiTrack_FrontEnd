import "./Sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <aside className="sidebar">

            <NavLink to="/dashboard">
                Dashboard
            </NavLink>

            <NavLink to="/clients">
                Clients
            </NavLink>

            <NavLink to="/products">
                Produits
            </NavLink>

            <NavLink to="/orders">
                Commandes
            </NavLink>

            <NavLink to="/profile">
                Profile
            </NavLink>

            <button onClick={logout}>

                Déconnexion

            </button>

        </aside>

    );

}
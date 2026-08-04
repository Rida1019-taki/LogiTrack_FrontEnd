import "./Sidebar.css";
import { NavLink } from "react-router-dom";

export default function Sidebar(){

    return(

        <aside className="sidebar">

            <h2>LogiTrack</h2>

            <NavLink to="/dashboard">
                Dashboard
            </NavLink>

            <NavLink to="/clients">
                Clients
            </NavLink>

            <NavLink to="/products">
                Products
            </NavLink>

            <NavLink to="/orders">
                Orders
            </NavLink>

            <NavLink to="/users">
                Users
            </NavLink>

            <NavLink to="/profile">
                Profile
            </NavLink>

        </aside>

    )

}
import "./Navbar.css";

export default function Navbar() {

    const nom = localStorage.getItem("nom");
    const prenom = localStorage.getItem("prenom");
    const role = localStorage.getItem("role");

    return (

        <nav className="navbar">

            <h2>LogiTrack</h2>

            <div className="navbar-user">

                <span>{nom} {prenom}</span>

                <small>{role}</small>

            </div>

        </nav>

    );

}
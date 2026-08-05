import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

export default function Profile() {

    return (

        <>
            <Navbar />

            <div className="layout">

                <Sidebar />

                <main className="content">

                    <div className="profile-card">

                        <h2>Mon Profil</h2>

                        <p><span>Nom :</span> {localStorage.getItem("nom")}</p>

                        <p><span>Email :</span> {localStorage.getItem("email")}</p>

                        <p><span>Rôle :</span> {localStorage.getItem("role")}</p>

                    </div>

                </main>

            </div>

        </>

    );

}
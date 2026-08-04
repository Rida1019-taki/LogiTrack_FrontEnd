import "./Navbar.css";

export default function Navbar() {
    return (
        <header className="navbar">
            <h2>LogiTrack</h2>

            <div className="navbar-right">
                <span className="notification">🔔</span>

                <div className="profile">
                    <img
                        src="https://i.pravatar.cc/40"
                        alt="profile"
                    />

                    <span>Admin</span>
                </div>
            </div>
        </header>
    );
}
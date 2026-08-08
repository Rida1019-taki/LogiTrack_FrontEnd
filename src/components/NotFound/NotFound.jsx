import "./NotFound.css";

export default function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>

            <h2>Page introuvable</h2>

            <p>
                La page que vous recherchez n'existe pas.
            </p>

            <a href="/dashboard">Retour au Dashboard</a>
        </div>
    );
}
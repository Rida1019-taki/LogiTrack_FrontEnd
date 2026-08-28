    import { Link } from "react-router-dom";

    export default function AccessDenied() {

        return (

            <div className="center">

                <h1>403</h1>

                <h2>Accès refusé</h2>

                <Link to="/dashboard">

                    Retour au Dashboard

                </Link>

            </div>

        );

    }

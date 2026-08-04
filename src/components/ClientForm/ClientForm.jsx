import { useState } from "react";
import "./ClientForm.css";

export default function ClientForm({
                                       initialData = {},
                                       onSubmit,
                                   }) {
    const [client, setClient] = useState({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        address: initialData.address || "",
    });

    const handleChange = (e) => {
        setClient({
            ...client,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(client);
    };

    return (
        <form className="client-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label>First Name</label>
                <input
                    type="text"
                    name="firstName"
                    value={client.firstName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Last Name</label>
                <input
                    type="text"
                    name="lastName"
                    value={client.lastName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={client.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Phone</label>
                <input
                    type="text"
                    name="phone"
                    value={client.phone}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Address</label>
                <textarea
                    name="address"
                    value={client.address}
                    onChange={handleChange}
                />
            </div>

            <button type="submit">
                Save Client
            </button>

        </form>
    );
}
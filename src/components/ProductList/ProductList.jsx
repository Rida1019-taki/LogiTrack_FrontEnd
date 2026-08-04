import "./ProductList.css";

export default function ProductList({ products }) {
    return (
        <table className="product-table">

            <thead>
            <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
            </tr>
            </thead>

            <tbody>

            {products.map((product) => (

                <tr key={product.id}>

                    <td>{product.name}</td>

                    <td>{product.category}</td>

                    <td>{product.price} €</td>

                    <td>{product.stock}</td>

                    <td>

                        <button>View</button>

                        <button>Edit</button>

                        <button>Delete</button>

                    </td>

                </tr>

            ))}

            </tbody>

        </table>
    );
}
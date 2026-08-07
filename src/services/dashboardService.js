import clientService from "./clientService";
import productService from "./productService";
import orderService from "./orderService";

const getDashboard = async () => {

    const [
        clients,
        products,
        orders,
        pending,
        shipped,
        delivered,
        lowStock,
        topProduct,
        recentOrders
    ] = await Promise.all([

        clientService.count(),

        productService.count(),

        orderService.count(),

        orderService.countByStatus("EN_ATTENTE"),

        orderService.countByStatus("EXPEDIEE"),

        orderService.countByStatus("LIVREE"),

        productService.getLowStock(5),

        productService.topProduct(),

        orderService.recent()

    ]);

    return {

        clients: clients.data,

        products: products.data,

        orders: orders.data,

        pending: pending.data,

        shipped: shipped.data,

        delivered: delivered.data,

        lowStock: lowStock.data,

        topProduct: topProduct.data,

        recentOrders: recentOrders.data

    };

};

export default {
    getDashboard
};
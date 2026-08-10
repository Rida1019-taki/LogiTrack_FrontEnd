import clientService from "./clientService";
import productService from "./productService";
import orderService from "./orderService";

const getDashboard = () => { 

    return Promise.all([

        clientService.count(), 

        productService.count(), 

        orderService.count(), 

        orderService.countByStatus("EN_ATTENTE"),

        orderService.countByStatus("EXPEDIEE"),

        orderService.countByStatus("LIVREE"), 

        productService.getLowStock(5), 

        productService.topProduct(), 

        orderService.recent()
    ])
        .then((responses) => { 

            return { 

                clients: responses[0].data, 

                products: responses[1].data, 

                orders: responses[2].data, 

                pending: responses[3].data, 

                shipped: responses[4].data, 

                delivered: responses[5].data, 

                lowStock: responses[6].data, 

                topProduct: responses[7].data, 

                recentOrders: responses[8].data 
            }; 
        }); 
    }; 

export default { 

    getDashboard 
    
};
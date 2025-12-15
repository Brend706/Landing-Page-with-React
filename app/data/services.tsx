import { faBagShopping } from "@fortawesome/free-solid-svg-icons";
import { faMoneyBill } from "@fortawesome/free-solid-svg-icons";
import { faTruck } from "@fortawesome/free-solid-svg-icons";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import { faShopify } from "@fortawesome/free-brands-svg-icons";

const services = [
    {
        title: "Compra",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        link: "#",
        icon: faBagShopping,
        image: "https://www.marketingdirecto.com/wp-content/uploads/2019/07/retail-carrito-compra.jpg",
        active: true
    },
    {
        title: "Venta",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        link: "#",
        icon: faMoneyBill,
        image: "https://www.kpi-latam.com/wp-content/uploads/2019/12/VENTAS-Y-CALIDAD-EN-EL-SERVICIO-AL-CLIENTE.jpg",
        active: true
    },
    {
        title: "Delivery",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        link: "#",
        icon: faTruck,
        active: true
    },
    {
        title: "Empaquetado",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        link: "#",
        icon: faBoxOpen,
        active: true
    },
    {
        title: "Embolsado",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        link: "#",
        icon: faShopify,
        active: true
    },
];

export default services;

export type PortfolioProject = {
    title: string;
    description: {
        es: string;
        en: string;
    };
    tags: string[];
    link?: string;
};

export const portfolioProjects: PortfolioProject[] = [
    {
        title: "Zampa",
        description: {
            es: "Diseño y desarrollo de una experiencia digital para Zampa, centrada en una navegación clara y una presencia de marca cuidada.",
            en: "Design and development of a digital experience for Zampa, focused on clear navigation and a considered brand presence.",
        },
        tags: ["Diseño web", "Producto digital"],
    },
    {
        title: "Sozo3D",
        description: {
            es: "Proyecto web para presentar servicios y soluciones de visualización 3D con una interfaz visual y directa.",
            en: "Web project presenting 3D visualization services and solutions through a visual, straightforward interface.",
        },
        tags: ["3D", "Diseño web"],
    },
    {
        title: "3Dcalc+",
        description: {
            es: "Herramienta digital orientada a simplificar cálculos y presupuestos para proyectos de impresión y visualización 3D.",
            en: "Digital tool designed to simplify calculations and estimates for 3D printing and visualization projects.",
        },
        tags: ["Web app", "UX/UI", "3D"],
    },
    {
        title: "Webs para clientes",
        description: {
            es: "Diseño y desarrollo de sitios web a medida para clientes, desde la identidad visual hasta una experiencia lista para publicar.",
            en: "Custom website design and development for clients, from visual identity to a publication-ready experience.",
        },
        tags: ["Diseño web", "Desarrollo", "Clientes"],
    },
    {
        title: "StrideSense",
        description: {
            es: "Sistema de monitoreo en tiempo real para maratones. Arquitectura eficiente con Go, Kafka y Flutter.",
            en: "Real-time marathon monitoring system. Efficient architecture with Go, Kafka, and Flutter.",
        },
        tags: ["Diseño UI", "Go", "Kafka", "Flutter"],
        link: "https://github.com/onejensen",
    },
    {
        title: "Web Messenger",
        description: {
            es: "Aplicación de mensajería full-stack con enfoque en la experiencia de usuario y comunicación en vivo.",
            en: "Full-stack messaging app with a focus on user experience and live communication.",
        },
        tags: ["UI/UX", "Node.js", "Flutter"],
        link: "https://github.com/onejensen/web-messenger",
    },
    {
        title: "Cars-Comparison",
        description: {
            es: "Aplicación web en Go para comparar especificaciones de vehículos.",
            en: "Go web application for vehicle specification comparisons.",
        },
        tags: ["Go", "HTML/CSS", "PostgreSQL"],
        link: "https://github.com/onejensen/cars",
    },
    {
        title: "Accelerometer App",
        description: {
            es: "App móvil para visualización de datos de sensores en tiempo real.",
            en: "Mobile app for real-time sensor data visualization.",
        },
        tags: ["Flutter", "Dart", "Sensors"],
        link: "https://github.com/onejensen",
    },
];

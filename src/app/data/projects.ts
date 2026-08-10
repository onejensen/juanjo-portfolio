import { ProjectPreviewVariant } from '../components/ProjectPreview';

export type PortfolioProject = {
    title: string;
    description: {
        es: string;
        en: string;
    };
    tags: string[];
    link: string;
    category: 'web' | 'software';
    preview: {
        variant: ProjectPreviewVariant;
        label: string;
        domain: string;
        image?: string;
    };
};

export const portfolioProjects: PortfolioProject[] = [
    {
        title: "Zampa",
        description: {
            es: "Diseño y desarrollo de una experiencia digital para Zampa, centrada en una navegación clara y una presencia de marca cuidada.",
            en: "Design and development of a digital experience for Zampa, focused on clear navigation and a considered brand presence.",
        },
        tags: ["Diseño web", "Producto digital"],
        category: "web",
        link: "https://www.getzampa.com/",
        preview: {
            variant: "zampa",
            label: "Descubre y disfruta",
            domain: "getzampa.com",
            image: "https://www.getzampa.com/assets/og-image-v2.png",
        },
    },
    {
        title: "Sozo3D",
        description: {
            es: "Proyecto web para presentar servicios y soluciones de visualización 3D con una interfaz visual y directa.",
            en: "Web project presenting 3D visualization services and solutions through a visual, straightforward interface.",
        },
        tags: ["3D", "Diseño web"],
        category: "web",
        link: "https://www.sozo3d.es/",
        preview: {
            variant: "sozo",
            label: "Impresión 3D personalizada",
            domain: "sozo3d.es",
            image: "https://sozo3d.es/assets/Logo_Sozo3D.jpg",
        },
    },
    {
        title: "3Dcalc+",
        description: {
            es: "Herramienta digital orientada a simplificar cálculos y presupuestos para proyectos de impresión y visualización 3D.",
            en: "Digital tool designed to simplify calculations and estimates for 3D printing and visualization projects.",
        },
        tags: ["Web app", "UX/UI", "3D"],
        category: "software",
        link: "https://www.3dcalc.app/index.html",
        preview: {
            variant: "calc",
            label: "Calcula. Presupuesta. Crea.",
            domain: "3dcalc.app",
            image: "https://www.3dcalc.app/assets/logo-512.png",
        },
    },
    {
        title: "Talleres Automarcos",
        description: {
            es: "Sitio web corporativo para un taller de automoción, diseñado para comunicar servicios y facilitar el contacto con clientes.",
            en: "Corporate website for an automotive workshop, designed to communicate services and make customer contact easier.",
        },
        tags: ["Diseño web", "Desarrollo", "Automoción"],
        category: "web",
        link: "https://www.talleresautomarcos.com/",
        preview: {
            variant: "automarcos",
            label: "Talleres Automarcos",
            domain: "talleresautomarcos.com",
            image: "https://www.talleresautomarcos.com/galeria/IMG-20250412-WA0008.jpg",
        },
    },
    {
        title: "Electromecánica EPROM",
        description: {
            es: "Web corporativa para servicios de electromecánica, con una presentación clara de especialidades y vías de contacto.",
            en: "Corporate website for electromechanical services, with a clear presentation of specialties and contact options.",
        },
        tags: ["Diseño web", "Desarrollo", "Servicios"],
        category: "web",
        link: "https://www.electromecanicaeprom.com/",
        preview: {
            variant: "eprom",
            label: "Electromecánica EPROM",
            domain: "electromecanicaeprom.com",
            image: "https://www.electromecanicaeprom.com/logo.jpg",
        },
    },
    {
        title: "Imper Zavala",
        description: {
            es: "Sitio web a medida para presentar servicios profesionales con una identidad digital directa y cuidada.",
            en: "Custom website presenting professional services through a direct, polished digital identity.",
        },
        tags: ["Diseño web", "Desarrollo", "Cliente"],
        category: "web",
        link: "https://www.imperzavala.com/",
        preview: {
            variant: "imperzavala",
            label: "Imper Zavala",
            domain: "imperzavala.com",
            image: "https://www.imperzavala.com/assets/og-image.jpg",
        },
    },
    {
        title: "StrideSense",
        description: {
            es: "Sistema de monitoreo en tiempo real para maratones. Arquitectura eficiente con Go, Kafka y Flutter.",
            en: "Real-time marathon monitoring system. Efficient architecture with Go, Kafka, and Flutter.",
        },
        tags: ["Diseño UI", "Go", "Kafka", "Flutter"],
        category: "software",
        link: "https://github.com/onejensen",
        preview: {
            variant: "stride",
            label: "Live race monitoring",
            domain: "github.com/onejensen",
        },
    },
    {
        title: "Web Messenger",
        description: {
            es: "Aplicación de mensajería full-stack con enfoque en la experiencia de usuario y comunicación en vivo.",
            en: "Full-stack messaging app with a focus on user experience and live communication.",
        },
        tags: ["UI/UX", "Node.js", "Flutter"],
        category: "software",
        link: "https://github.com/onejensen/web-messenger",
        preview: {
            variant: "messenger",
            label: "Conversaciones en vivo",
            domain: "github.com/onejensen",
        },
    },
    {
        title: "Cars-Comparison",
        description: {
            es: "Aplicación web en Go para comparar especificaciones de vehículos.",
            en: "Go web application for vehicle specification comparisons.",
        },
        tags: ["Go", "HTML/CSS", "PostgreSQL"],
        category: "software",
        link: "https://github.com/onejensen/cars",
        preview: {
            variant: "cars",
            label: "Compara cada detalle",
            domain: "github.com/onejensen",
        },
    },
    {
        title: "Accelerometer App",
        description: {
            es: "App móvil para visualización de datos de sensores en tiempo real.",
            en: "Mobile app for real-time sensor data visualization.",
        },
        tags: ["Flutter", "Dart", "Sensors"],
        category: "software",
        link: "https://github.com/onejensen",
        preview: {
            variant: "sensors",
            label: "Datos en movimiento",
            domain: "github.com/onejensen",
        },
    },
];

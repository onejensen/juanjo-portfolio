// src/app/i18n/translations.ts
export const translations = {
    es: {
        nav: {
            home: "Inicio",
            projects: "Proyectos",
            contact: "Contacto",
        },
        hero: {
            title1: "Construyendo software",
            title2: "con el ojo de un",
            title3: "diseñador.",
            description1: "Soy Juanjo. Combino años de experiencia en",
            description2: "Diseño Gráfico",
            description3: "con una sólida formación en desarrollo técnico en",
            description4: ". Mi enfoque es crear soluciones digitales donde la elegancia visual y el rendimiento se encuentran.",
            description5: "",
            description6: "",
        },
        expert: {
            title: "Mi Perfil Profesional",
            item1Title: "Diseño de Producto",
            item1Desc: "Capacidad para conceptualizar y prototipar interfaces que priorizan la usabilidad y la estética premium.",
            item2Title: "Desarrollo Moderno",
            item2Desc: "Implementación de sistemas robustos y aplicaciones nativas fluidas utilizando stacks tecnológicos de vanguardia.",
            item3Title: "Enfoque Híbrido",
            item3Desc: "Entiendo tanto el lenguaje visual como el técnico, facilitando la creación de productos coherentes y bien acabados.",
        },
        projects: {
            title: "Proyectos.",
            subtitle: "Una muestra de mi capacidad para integrar diseño y desarrollo en soluciones digitales funcionales.",
            cta: "Visitar web",
            viewAll: "Explorar Todo",
            selection: "Proyectos Seleccionados",
            websites: "Webs",
            software: "Software",
        },
        contact: {
            title1: "Di",
            title2: "Hola.",
            subtitle: "Disponible para nuevas oportunidades y colaboraciones técnicas donde el diseño y el código marquen la diferencia.",
            form: {
                name: "Nombre",
                namePlaceholder: "Tu nombre...",
                email: "Email",
                emailPlaceholder: "tu@email.com",
                message: "Mensaje",
                messagePlaceholder: "Hablemos de tu próximo proyecto...",
                submit: "Mandar Mensaje",
            },
            social: "Social",
            location: "Ubicación",
            locationDesc: "Diseño y código desde",
            locationEarth: "el Planeta Tierra.",
            locationSub: "Remoto / Worldwide",
        },
        footer: {
            copy: "Diseño y código por Juanjo Coll",
        }
    },
    en: {
        nav: {
            home: "Home",
            projects: "Projects",
            contact: "Contact",
        },
        hero: {
            title1: "Building software",
            title2: "with a designer's",
            title3: "eye.",
            description1: "I'm Juanjo. I blend years of experience in",
            description2: "Graphic Design",
            description3: "with solid technical development training at",
            description4: ". My focus is on creating digital solutions where visual elegance and performance meet.",
            description5: "",
            description6: "",
        },
        expert: {
            title: "My Professional Profile",
            item1Title: "Product Design",
            item1Desc: "Ability to conceptualize and prototype interfaces that prioritize usability and premium aesthetics.",
            item2Title: "Modern Development",
            item2Desc: "Implementation of robust systems and fluid native applications using cutting-edge technology stacks.",
            item3Title: "Hybrid Approach",
            item3Desc: "I understand both visual and technical languages, facilitating the creation of products coherent and well-finished.",
        },
        projects: {
            title: "Projects.",
            subtitle: "A sample of my ability to integrate design and development into functional digital solutions.",
            cta: "Visit website",
            viewAll: "Explore All",
            selection: "Selected Projects",
            websites: "Websites",
            software: "Software",
        },
        contact: {
            title1: "Say",
            title2: "Hello.",
            subtitle: "Available for new opportunities and technical collaborations where design and code make a difference.",
            form: {
                name: "Name",
                namePlaceholder: "Your name...",
                email: "Email",
                emailPlaceholder: "you@email.com",
                message: "Message",
                messagePlaceholder: "Let's talk about your next project...",
                submit: "Send Message",
            },
            social: "Social",
            location: "Location",
            locationDesc: "Design and code from",
            locationEarth: "Planet Earth.",
            locationSub: "Remote / Worldwide",
        },
        footer: {
            copy: "Design and code by Juanjo Coll",
        }
    }
};

export type Language = 'es' | 'en';
export type TranslationKeys = typeof translations.es;

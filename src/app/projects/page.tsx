"use client";

import ProjectCard from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';

export default function ProjectsPage() {
    const { t, language } = useLanguage();

    const projects = [
        {
            title: "StrideSense (Marathon Monitoring)",
            description: language === 'es' ? "Sistema de monitoreo en tiempo real para maratones. Backend en Go con Kafka para procesamiento de datos de alta frecuencia y Frontend en Flutter." : "Real-time marathon monitoring system. Go backend with Kafka for high-frequency data processing and Flutter frontend.",
            tags: ["Go", "Kafka", "Flutter", "Real-time"],
            link: "https://github.com/onejensen"
        },
        {
            title: "Web Messenger",
            description: language === 'es' ? "Aplicación de mensajería en tiempo real. Demuestra el manejo de websockets y estado complejo en el frontend." : "Real-time messaging application. Demonstrates websocket handling and complex frontend state management.",
            tags: ["Flutter", "Node.js", "Socket.IO"],
            link: "https://github.com/onejensen/web-messenger"
        },
        {
            title: "Cars-Comparison",
            description: language === 'es' ? "Aplicación web en Go para comparar especificaciones de vehículos." : "Go web application for vehicle specification comparisons.",
            tags: ["Go", "HTML/CSS", "PostgreSQL"],
            link: "https://github.com/onejensen/cars"
        },
        {
            title: "Accelerometer App",
            description: language === 'es' ? "App móvil para visualización de datos de sensores en tiempo real." : "Mobile app for real-time sensor data visualization.",
            tags: ["Flutter", "Dart", "Sensors"],
            link: "https://github.com/onejensen"
        }
    ];

    return (
        <div className="space-y-24">
            <div className="space-y-6">
                <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white">{t.projects.title}</h1>
                <p className="text-xl text-zinc-400 max-w-2xl font-medium leading-relaxed">
                    {t.projects.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </div>
    );
}

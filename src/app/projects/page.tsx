"use client";

import ProjectCard from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { portfolioProjects } from '../data/projects';

export default function ProjectsPage() {
    const { t, language } = useLanguage();

    return (
        <div className="space-y-24">
            <div className="space-y-6">
                <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white">{t.projects.title}</h1>
                <p className="text-xl text-zinc-400 max-w-2xl font-medium leading-relaxed">
                    {t.projects.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                {portfolioProjects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        title={project.title}
                        description={project.description[language]}
                        tags={project.tags}
                        link={project.link}
                        preview={project.preview}
                    />
                ))}
            </div>
        </div>
    );
}

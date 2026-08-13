"use client";

import ProjectCard from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { portfolioProjects } from '../data/projects';

export default function ProjectsPage() {
    const { t, language } = useLanguage();
    const websiteProjects = portfolioProjects.filter((project) => project.category === 'web');
    const softwareProjects = portfolioProjects.filter((project) => project.category === 'software');

    return (
        <div className="space-y-24">
            <div className="hero-motion space-y-6">
                <p className="hero-kicker">Juanjo Coll / Portfolio</p>
                <h1 className="hero-motion__title text-5xl md:text-8xl font-bold tracking-tighter text-white">{t.projects.title}</h1>
                <p className="text-xl text-zinc-400 max-w-2xl font-medium leading-relaxed">
                    {t.projects.subtitle}
                </p>
            </div>

            <section className="reveal-section space-y-8">
                <h2 className="border-b border-zinc-900 pb-5 text-xs font-black uppercase tracking-[0.4em] text-zinc-500">{t.projects.websites}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {websiteProjects.map((project) => (
                        <ProjectCard key={project.title} title={project.title} description={project.description[language]} tags={project.tags} link={project.link} category={project.category} preview={project.preview} />
                    ))}
                </div>
            </section>

            <section className="reveal-section space-y-8">
                <h2 className="border-b border-zinc-900 pb-5 text-xs font-black uppercase tracking-[0.4em] text-zinc-500">{t.projects.software}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {softwareProjects.map((project) => (
                        <ProjectCard key={project.title} title={project.title} description={project.description[language]} tags={project.tags} link={project.link} category={project.category} preview={project.preview} />
                    ))}
                </div>
            </section>
        </div>
    );
}

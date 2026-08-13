"use client";

import ProjectCard from './components/ProjectCard';
import { useLanguage } from './context/LanguageContext';
import { portfolioProjects } from './data/projects';

export default function Home() {
    const { t, language } = useLanguage();
    const websiteProjects = portfolioProjects.filter((project) => project.category === 'web');
    const softwareProjects = portfolioProjects.filter((project) => project.category === 'software');

    return (
        <div className="space-y-32">
            <section className="hero-motion space-y-10">
                <p className="hero-kicker">Juanjo Coll / Portfolio</p>
                <h1 className="hero-motion__title text-5xl md:text-8xl font-bold tracking-tighter leading-[1.1] text-white max-w-5xl">
                    {t.hero.title1} <br />
                    <span className="text-zinc-600">{t.hero.title2} </span> <br />
                    {t.hero.title3}
                </h1>
                <p className="hero-motion__copy max-w-3xl text-xl text-zinc-400 leading-relaxed font-medium">
                    {t.hero.description1} {t.hero.description2} {t.hero.description3} Kood/Sisu{t.hero.description4}
                </p>
            </section>

            <section className="reveal-section space-y-20">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-8">
                    <h2 className="text-xs font-black uppercase tracking-[0.4em] text-zinc-600">{t.projects.selection}</h2>
                    <a href="/projects" className="text-xs font-black uppercase tracking-widest text-white hover:text-blue-500 transition-colors flex items-center gap-3">
                        {t.projects.viewAll} <span className="text-zinc-800">/</span>
                    </a>
                </div>
                <div className="space-y-16">
                    <section className="reveal-section space-y-8">
                        <h3 className="text-lg font-bold text-white">{t.projects.websites}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {websiteProjects.map((project) => (
                                <ProjectCard key={project.title} title={project.title} description={project.description[language]} tags={project.tags} link={project.link} category={project.category} preview={project.preview} />
                            ))}
                        </div>
                    </section>
                    <section className="reveal-section space-y-8">
                        <h3 className="text-lg font-bold text-white">{t.projects.software}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {softwareProjects.slice(0, 3).map((project) => (
                                <ProjectCard key={project.title} title={project.title} description={project.description[language]} tags={project.tags} link={project.link} category={project.category} preview={project.preview} />
                            ))}
                        </div>
                    </section>
                </div>
            </section>

            <section className="reveal-section space-y-20">
                <div className="border-b border-zinc-900 pb-8">
                    <h2 className="text-xs font-black uppercase tracking-[0.4em] text-zinc-600">{t.expert.title}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-12 gap-y-16">
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-white tracking-tight">{t.expert.item1Title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed font-medium">{t.expert.item1Desc}</p>
                    </div>
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-white tracking-tight">{t.expert.item2Title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed font-medium">{t.expert.item2Desc}</p>
                    </div>
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-white tracking-tight">{t.expert.item3Title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed font-medium">{t.expert.item3Desc}</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

"use client";

import { useLanguage } from '../context/LanguageContext';
import ProjectPreview, { ProjectPreviewVariant } from './ProjectPreview';

interface ProjectCardProps {
    title: string;
    description: string;
    tags?: string[];
    link: string;
    category: 'web' | 'software';
    preview: {
        variant: ProjectPreviewVariant;
        label: string;
        domain: string;
        image?: string;
    };
}

export default function ProjectCard({ title, description, tags, link, category, preview }: ProjectCardProps) {
    const { t } = useLanguage();

    return (
        <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.projects.cta}: ${title}`}
            className="project-card group relative block overflow-hidden rounded-lg border border-zinc-800/50 bg-zinc-900/40 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
            <ProjectPreview {...preview} kindLabel={category === 'web' ? t.projects.websites : t.projects.software} />
            <div className="space-y-4 p-8">
                <div className="flex flex-wrap gap-2">
                    {tags?.map((tag) => (
                        <span key={tag} className="text-[10px] font-black uppercase tracking-[0.2em] text-white bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                            {tag}
                        </span>
                    ))}
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-white transition-colors">
                    {title}
                </h3>

                <p className="text-zinc-400 leading-relaxed line-clamp-2 text-sm font-medium">
                    {description}
                </p>

                <div className="pt-4">
                    <span className="inline-flex items-center gap-3 rounded-md bg-white px-5 py-3 text-xs font-black uppercase tracking-widest text-black transition-transform duration-300 group-hover:translate-x-1">
                        {t.projects.cta}
                        <span aria-hidden="true">-&gt;</span>
                    </span>
                </div>
            </div>
        </a>
    );
}

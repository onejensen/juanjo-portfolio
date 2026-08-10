"use client";

import { useLanguage } from '../context/LanguageContext';

interface ProjectCardProps {
    title: string;
    description: string;
    tags?: string[];
    link?: string;
}

export default function ProjectCard({ title, description, tags, link }: ProjectCardProps) {
    const { t } = useLanguage();

    return (
        <div className="group relative p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-all duration-300">
            <div className="space-y-4">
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
                    {link ? (
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-black font-black text-xs uppercase tracking-widest volumetric-hover"
                        >
                            {t.projects.cta}
                            <svg aria-hidden="true" className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    ) : (
                        <span className="inline-flex px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 border border-zinc-800 rounded">
                            {t.projects.privateProject}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

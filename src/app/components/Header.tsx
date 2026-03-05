"use client";

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
    const { language, setLanguage, t } = useLanguage();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-zinc-900">
            <nav className="mx-auto max-w-5xl px-6 py-6 flex justify-between items-center">
                <Link href="/" className="text-xl font-black tracking-tighter text-white hover:opacity-80 transition-opacity">
                    Juanjo Coll
                </Link>
                <div className="flex items-center gap-10">
                    <div className="hidden sm:flex items-center gap-8">
                        <Link href="/" className="text-sm font-bold text-zinc-400 hover:text-white transition-colors">{t.nav.home}</Link>
                        <Link href="/projects" className="text-sm font-bold text-zinc-400 hover:text-white transition-colors">{t.nav.projects}</Link>
                        <Link href="/contact" className="text-sm font-bold text-zinc-400 hover:text-white transition-colors">{t.nav.contact}</Link>
                    </div>

                    <button
                        onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 hover:border-zinc-700 transition-colors"
                    >
                        <span className={`text-[10px] font-black tracking-widest ${language === 'es' ? 'text-white' : 'text-zinc-600'}`}>ES</span>
                        <span className="text-zinc-800 text-[10px]">/</span>
                        <span className={`text-[10px] font-black tracking-widest ${language === 'en' ? 'text-white' : 'text-zinc-600'}`}>EN</span>
                    </button>
                </div>
            </nav>
        </header>
    );
}

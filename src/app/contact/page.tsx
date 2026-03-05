"use client";

import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function ContactPage() {
    const { t } = useLanguage();

    return (
        <div className="space-y-32">
            <div className="space-y-8 text-center sm:text-left">
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">
                    {t.contact.title1} <span className="text-blue-500 italic">{t.contact.title2}</span>
                </h1>
                <p className="text-xl text-zinc-400 max-w-2xl font-medium mx-auto sm:mx-0 leading-relaxed text-balance">
                    {t.contact.subtitle}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-32 items-start">
                <form className="space-y-16">
                    <div className="space-y-4">
                        <label htmlFor="name" className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">{t.contact.form.name}</label>
                        <input
                            type="text"
                            id="name"
                            className="w-full text-white text-xl py-4"
                            placeholder={t.contact.form.namePlaceholder}
                        />
                    </div>
                    <div className="space-y-4">
                        <label htmlFor="email" className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">{t.contact.form.email}</label>
                        <input
                            type="email"
                            id="email"
                            className="w-full text-white text-xl py-4"
                            placeholder={t.contact.form.emailPlaceholder}
                        />
                    </div>
                    <div className="space-y-4">
                        <label htmlFor="message" className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">{t.contact.form.message}</label>
                        <textarea
                            id="message"
                            rows={4}
                            className="w-full text-white text-xl py-4 resize-none"
                            placeholder={t.contact.form.messagePlaceholder}
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="w-full sm:w-auto px-16 py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs volumetric-hover mb-20 sm:mb-0"
                    >
                        {t.contact.form.submit}
                    </button>
                </form>

                <div className="space-y-20">
                    <div className="space-y-6">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">{t.contact.social}</h3>
                        <div className="space-y-6 text-3xl font-bold">
                            <a href="mailto:juanjocollgarcia@gmail.com" className="block text-white hover:text-blue-500 transition-all underline decoration-zinc-900 underline-offset-[12px] hover:decoration-blue-500/50">Email</a>
                            <a href="https://github.com/onejensen" target="_blank" className="block text-white hover:text-blue-500 transition-all underline decoration-zinc-900 underline-offset-[12px] hover:decoration-blue-500/50">GitHub</a>
                            <a href="https://www.linkedin.com/in/juanjo-coll/" target="_blank" className="block text-white hover:text-blue-500 transition-all underline decoration-zinc-900 underline-offset-[12px] hover:decoration-blue-500/50">LinkedIn</a>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">{t.contact.location}</h3>
                        <div className="text-2xl font-bold text-white leading-tight">
                            {t.contact.locationDesc} <br />
                            <span className="text-blue-500">{t.contact.locationEarth}</span> <br />
                            <p className="text-zinc-500 text-sm mt-4 font-black uppercase tracking-widest">{t.contact.locationSub}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

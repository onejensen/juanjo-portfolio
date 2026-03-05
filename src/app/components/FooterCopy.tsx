"use client";

import { useLanguage } from "../context/LanguageContext";

export function FooterCopy() {
    const { t } = useLanguage();
    return <span>{t.footer.copy}</span>;
}

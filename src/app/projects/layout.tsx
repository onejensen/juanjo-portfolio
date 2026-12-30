import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Proyectos web y software | Juanjo Coll",
    description: "Webs, apps y software diseñados y desarrollados por Juanjo Coll: Zampa, 3Dcalc+, Sozo3D, talleres y negocios locales de Mallorca.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contacto | Juanjo Coll",
    description: "Contacta con Juanjo Coll, diseñador gráfico y desarrollador de software, para nuevos proyectos y colaboraciones.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}

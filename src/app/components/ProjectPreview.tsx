export type ProjectPreviewVariant =
    | 'zampa'
    | 'sozo'
    | 'calc'
    | 'automarcos'
    | 'eprom'
    | 'imperzavala'
    | 'stride'
    | 'messenger'
    | 'cars'
    | 'sensors';

interface ProjectPreviewProps {
    variant: ProjectPreviewVariant;
    label: string;
    domain: string;
    image?: string;
}

export default function ProjectPreview({ variant, label, domain, image }: ProjectPreviewProps) {
    return (
        <div className={`project-preview project-preview--${variant}`} aria-hidden="true">
            {image && <img className="project-preview__image" src={image} alt="" />}
            <div className="project-preview__shade" />
            <div className="project-preview__browser">
                <span />
                <span />
                <span />
                <p>{domain}</p>
            </div>
            <div className="project-preview__content">
                <span className="project-preview__eyebrow">Proyecto web</span>
                <strong>{label}</strong>
                <i />
                <i />
            </div>
        </div>
    );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCaseStudy, caseStudies } from '@/lib/case-studies';
import styles from './page.module.css';

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const resolvedParams = await params;
    const project = getCaseStudy(resolvedParams.slug);

    if (!project) {
        return { title: 'Project Not Found' };
    }

    return {
        title: `${project.title} | Emmanuel Ndudi`,
        description: project.subtitle,
    };
}

// Generating static params for all case studies
export async function generateStaticParams() {
    return caseStudies.map((study) => ({
        slug: study.slug,
    }));
}



export default async function CaseStudyPage({ params }: PageProps) {
    const resolvedParams = await params;
    const project = getCaseStudy(resolvedParams.slug);

    if (!project) {
        notFound();
    }

    return (
        <article className={styles.caseStudy}>
            <div className={styles.content}>
                <Link href="/work" className={styles.backLink}>
                    ← Back to all work
                </Link>

                <header className={styles.header}>
                    <span className={styles.category}>{project.category}</span>
                    <h1 className={styles.title}>{project.title}</h1>
                    <p className={styles.subtitle}>{project.subtitle}</p>
                </header>

                <div className={styles.statsGrid}>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Role</span>
                        <span className={styles.statValue}>Lead Engineer</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Impact</span>
                        <div className={styles.impactList}>
                            {project.overview.impact.map((item, i) => (
                                <div key={i} className={styles.impactItem}>{item}</div>
                            ))}
                        </div>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statLabel}>Stack</span>
                        <div className={styles.techList}>
                            {project.technologies.map((tech) => (
                                <span key={tech} className={styles.techTag}>{tech}</span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Overview</h2>
                    <div className={styles.sectionContent}>
                        <p><strong>Problem:</strong> {project.overview.problem}</p>
                        <p><strong>Solution:</strong> {project.overview.solution}</p>
                    </div>
                </div>

                {project.sections.map((section, index) => (
                    <div key={index} className={styles.section}>
                        <h2 className={styles.sectionTitle}>{section.title}</h2>
                        <div className={styles.sectionContent}>
                            <p>{section.content}</p>
                        </div>
                    </div>
                ))}

                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Key Features</h2>
                    <div className={styles.techList}>
                        {project.features.map((feature) => (
                            <span key={feature} className={styles.techTag} style={{ background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}>
                                {feature}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </article>
    );
}

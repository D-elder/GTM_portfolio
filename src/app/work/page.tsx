import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Case Studies | Emmanuel Ndudi',
    description: 'Selected work in GTM systems, AI automation, and full-stack architecture.',
};
import { caseStudies } from '@/lib/case-studies';
import styles from './page.module.css';

export default function WorkPage() {
    return (
        <div className={styles.workPage}>
            <div className={styles.workContent}>
                <header className={styles.workHeader}>
                    <span className={styles.pageLabel}>Case Studies</span>
                    <h1 className={styles.pageTitle}>Selected Work</h1>
                    <p className={styles.pageSubtitle}>
                        A deep dive into the systems, data pipelines, and automation architectures I&apos;ve built.
                        Real problems, technical solutions, and measurable impact.
                    </p>
                </header>

                <div className={styles.workGrid}>
                    {caseStudies.map((project) => (
                        <Link key={project.slug} href={`/work/${project.slug}`} className={styles.projectCard}>
                            <div className={`project-cover ${styles.projectImage}`} data-project={project.slug}>
                                {project.emoji}
                            </div>
                            <div className={styles.projectContent}>
                                <span className={styles.projectTag}>{project.category}</span>
                                <h2 className={styles.projectTitle}>{project.title}</h2>
                                <p className={styles.projectDescription}>{project.subtitle}</p>

                                <div className={styles.projectFeatures}>
                                    {project.technologies.slice(0, 3).map(tech => (
                                        <span key={tech} className={styles.featureTag}>{tech}</span>
                                    ))}
                                </div>

                                <div className={styles.viewProjectLink}>
                                    View Case Study
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

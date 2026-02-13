import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'GTM Systems | Emmanuel Ndudi',
    description: 'GTM Engineering & Revenue Operations. Lead scoring, pipeline automation, and attribution systems that scale.',
};
import styles from './page.module.css';

const features = [
    {
        icon: '🎯',
        title: 'Lead Scoring',
        description: 'Intelligent lead qualification systems that prioritize your sales team\'s efforts on high-value prospects.',
    },
    {
        icon: '📊',
        title: 'Pipeline Automation',
        description: 'End-to-end pipeline management with automated stage transitions, alerts, and forecasting.',
    },
    {
        icon: '🔗',
        title: 'CRM Integration',
        description: 'Seamless integration with Salesforce, HubSpot, and other CRM platforms for unified data.',
    },
    {
        icon: '📈',
        title: 'Revenue Attribution',
        description: 'Multi-touch attribution models that accurately measure marketing and sales impact.',
    },
    {
        icon: '⚡',
        title: 'Real-time Analytics',
        description: 'Live dashboards and reporting that give you instant visibility into GTM performance.',
    },
    {
        icon: '🔄',
        title: 'Process Optimization',
        description: 'Continuous improvement of sales and marketing workflows based on data-driven insights.',
    },
];

const projects = [
    {
        slug: 'bulb-ai',
        emoji: '💡',
        tag: 'Analytics Platform',
        title: 'BulbAI',
        description: 'AI-powered analytics transforming raw data into actionable GTM insights.',
    },
    {
        slug: 'm-cube',
        emoji: '📊',
        tag: 'Revenue Engine',
        title: 'M-Cube',
        description: 'Automated revenue operations processing thousands of leads monthly.',
    },
];

export default function GTMPage() {
    return (
        <div className={styles.servicePage}>
            <div className={styles.serviceContent}>
                <header className={styles.serviceHeader}>
                    <span className={styles.pageLabel}>GTM Systems</span>
                    <h1 className={styles.pageTitle}>Go-to-Market Engineering</h1>
                    <p className={styles.pageSubtitle}>
                        I build the technical infrastructure that powers modern go-to-market strategies. From lead scoring to revenue attribution, every system is designed to scale.
                    </p>
                </header>

                <section className={styles.featuresSection}>
                    <h2 className={styles.sectionTitle}>Capabilities</h2>
                    <div className={styles.featuresGrid}>
                        {features.map((feature) => (
                            <div key={feature.title} className={styles.featureCard}>
                                <div className={styles.featureIcon}>{feature.icon}</div>
                                <h3 className={styles.featureTitle}>{feature.title}</h3>
                                <p className={styles.featureDescription}>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.projectsSection}>
                    <h2 className={styles.sectionTitle}>Related Projects</h2>
                    <div className={styles.projectsGrid}>
                        {projects.map((project) => (
                            <Link key={project.slug} href={`/work/${project.slug}`} className={styles.projectCard}>
                                <div className={styles.projectEmoji}>{project.emoji}</div>
                                <span className={styles.projectTag}>{project.tag}</span>
                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.projectDescription}>{project.description}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className={styles.ctaSection}>
                    <h2 className={styles.ctaTitle}>Need a GTM system?</h2>
                    <p className={styles.ctaDescription}>
                        Let&apos;s discuss how I can help you build infrastructure that scales your revenue operations.
                    </p>
                    <Link href="/contact" className={styles.ctaButton}>
                        Get in Touch
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </section>
            </div>
        </div>
    );
}

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'AI Automation | Emmanuel Ndudi',
    description: 'Intelligent workflows, custom AI agents, and automated decision systems.',
};
import styles from './page.module.css';

const features = [
    {
        icon: '🤖',
        title: 'Custom AI Agents',
        description: 'Autonomous agents that handle complex tasks, from customer support to procurement decisions.',
    },
    {
        icon: '⚡',
        title: 'Workflow Automation',
        description: 'end-to-end process automation using n8n and Make to connect your tools and eliminate manual work.',
    },
    {
        icon: '🔋',
        title: 'Data Pipelines',
        description: 'Robust ETL pipelines that move and transform data between your systems reliably.',
    },
    {
        icon: '🕷️',
        title: 'Intelligent Scraping',
        description: 'Targeted data extraction agents that gather market intelligence and competitor data.',
    },
    {
        icon: '📄',
        title: 'Document Processing',
        description: 'Automated extraction and classification of data from invoices, contracts, and other documents.',
    },
    {
        icon: '🧠',
        title: 'Decision Systems',
        description: 'Rule-based and AI-driven logic engines that automate business decisions.',
    },
];

const projects = [
    {
        slug: 'smart-buy',
        emoji: '🛒',
        tag: 'AI Agent',
        title: 'SmartBuy Assistant',
        description: 'Intelligent purchasing agent that automates procurement decisions.',
    },
    {
        slug: 'creator-os',
        emoji: '🎨',
        tag: 'Creative Automation',
        title: 'CreatorOS',
        description: 'Automated research-to-script workflow for content creators.',
    },
];

export default function AutomationPage() {
    return (
        <div className={styles.servicePage}>
            <div className={styles.serviceContent}>
                <header className={styles.serviceHeader}>
                    <span className={styles.pageLabel}>AI Automation</span>
                    <h1 className={styles.pageTitle}>Intelligent Autonomous Systems</h1>
                    <p className={styles.pageSubtitle}>
                        I build custom AI agents and automation workflows that turn manual processes into scalable, self-managing systems.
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
                    <h2 className={styles.ctaTitle}>Ready to automate?</h2>
                    <p className={styles.ctaDescription}>
                        Stop doing busy work. Let&apos;s build systems that do it for you.
                    </p>
                    <Link href="/contact" className={styles.ctaButton}>
                        Start Automating
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </section>
            </div>
        </div>
    );
}

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'System Architecture | Emmanuel Ndudi',
    description: 'Designing scalable, event-driven, and modular systems for growth.',
};
import styles from './page.module.css';

const approaches = [
    {
        icon: '⚡',
        title: 'Event-Driven',
        description: 'Decoupled systems that react to changes in real-time, ensuring scalability and resilience.',
    },
    {
        icon: '🏗️',
        title: 'Modular Design',
        description: 'Component-based architecture that allows for easy maintenance and independent scaling.',
    },
    {
        icon: '🔒',
        title: 'Data Integrity',
        description: 'Single source of truth design patterns that ensure data consistency across your stack.',
    },
    {
        icon: '🚀',
        title: 'Performance First',
        description: 'Optimized from the ground up for speed, efficient resource usage, and low latency.',
    },
    {
        icon: '🛡️',
        title: 'Security by Design',
        description: 'Robust security controls and compliance measures built into the foundation.',
    },
    {
        icon: '🔮',
        title: 'Future Proof',
        description: 'Flexible architectures designed to evolve with your business needs and new technologies.',
    },
];

export default function ArchitecturePage() {
    return (
        <div className={styles.servicePage}>
            <div className={styles.serviceContent}>
                <header className={styles.serviceHeader}>
                    <span className={styles.pageLabel}>System Architecture</span>
                    <h1 className={styles.pageTitle}>Designing for Scale</h1>
                    <p className={styles.pageSubtitle}>
                        Great systems don&apos;t happen by accident. I design robust, scalable architectures that support your business growth from day one.
                    </p>
                </header>

                <section className={styles.featuresSection}>
                    <h2 className={styles.sectionTitle}>Design Philosophy</h2>
                    <div className={styles.featuresGrid}>
                        {approaches.map((item) => (
                            <div key={item.title} className={styles.featureCard}>
                                <div className={styles.featureIcon}>{item.icon}</div>
                                <h3 className={styles.featureTitle}>{item.title}</h3>
                                <p className={styles.featureDescription}>{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.ctaSection}>
                    <h2 className={styles.ctaTitle}>Building something complex?</h2>
                    <p className={styles.ctaDescription}>
                        Let&apos;s design a system that can handle your ambitions.
                    </p>
                    <Link href="/contact" className={styles.ctaButton}>
                        Discuss Architecture
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </section>
            </div>
        </div>
    );
}

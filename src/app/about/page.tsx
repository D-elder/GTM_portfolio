import type { Metadata } from 'next';
import Image from 'next/image';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: 'About | Emmanuel Ndudi',
    description: 'GTM Engineer & AI Automation Specialist helping companies build systems that scale.',
};

const skills = [
    {
        title: 'GTM & Revenue',
        items: ['Lead Scoring', 'Pipeline Automation', 'Attribution', 'CRM Integration', 'Revenue Analytics'],
    },
    {
        title: 'AI & Automation',
        items: ['LLM Integration', 'Custom AI Agents', 'n8n / Make', 'Data Pipelines', 'Process Automation'],
    },
    {
        title: 'Development',
        items: ['Python', 'TypeScript', 'React / Next.js', 'Node.js', 'PostgreSQL', 'APIs'],
    },
];

const experience = [
    {
        period: '2023 – Present',
        title: 'GTM Engineer & AI Automation Specialist',
        company: 'Independent',
        description: 'Building AI-powered GTM systems and automation infrastructure for startups and scale-ups. Specializing in revenue operations, lead scoring, and intelligent workflow automation.',
    },
    {
        period: '2021 – 2023',
        title: 'Systems Engineer',
        company: 'Previous Company',
        description: 'Designed and implemented internal tools and data systems. Built automated reporting pipelines and integrated various business systems.',
    },
];

export default function AboutPage() {
    return (
        <div className={styles.aboutPage}>
            <div className={styles.aboutContent}>
                <header className={styles.aboutHeader}>
                    <span className={styles.pageLabel}>About</span>
                    <h1 className={styles.pageTitle}>Emmanuel Ndudi</h1>
                    <p className={styles.pageSubtitle}>
                        GTM Engineer & AI Automation Specialist helping companies build systems that scale revenue and operations.
                    </p>
                </header>

                <div className={styles.aboutGrid}>
                    <div className={styles.aboutImage}>
                        <Image
                            src="/images/emmanuel.png"
                            alt="Emmanuel Ndudi"
                            fill
                            style={{ objectFit: 'cover' }}
                            priority
                        />
                    </div>
                    <div className={styles.aboutText}>
                        <p>
                            I&apos;m a systems thinker who bridges the gap between business strategy and technical implementation. My work focuses on building intelligent systems that automate complex workflows and drive measurable growth.
                        </p>
                        <p>
                            With a background in both engineering and go-to-market strategy, I bring a unique perspective to solving revenue and operations challenges. I believe the best systems are those that are simple, scalable, and solve real problems.
                        </p>
                        <p>
                            When I&apos;m not building systems, you&apos;ll find me exploring new AI technologies, contributing to open-source projects, or writing about the intersection of automation and business growth.
                        </p>
                    </div>
                </div>

                {/* Skills Section */}
                <section className={styles.skillsSection}>
                    <h2 className={styles.sectionTitle}>Skills & Expertise</h2>
                    <div className={styles.skillsGrid}>
                        {skills.map((skill) => (
                            <div key={skill.title} className={styles.skillCard}>
                                <h3 className={styles.skillTitle}>{skill.title}</h3>
                                <div className={styles.skillList}>
                                    {skill.items.map((item) => (
                                        <span key={item} className={styles.skillTag}>{item}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Experience Section */}
                <section className={styles.experienceSection}>
                    <h2 className={styles.sectionTitle}>Experience</h2>
                    <div className={styles.experienceList}>
                        {experience.map((exp) => (
                            <div key={exp.title} className={styles.experienceItem}>
                                <span className={styles.experiencePeriod}>{exp.period}</span>
                                <div>
                                    <h3 className={styles.experienceTitle}>{exp.title}</h3>
                                    <p className={styles.experienceCompany}>{exp.company}</p>
                                    <p className={styles.experienceDescription}>{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

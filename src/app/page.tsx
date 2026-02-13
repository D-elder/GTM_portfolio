import Link from 'next/link';
import styles from './page.module.css';

const services = [
  {
    icon: '📈',
    title: 'GTM Systems',
    description: 'End-to-end go-to-market infrastructure. From lead scoring to pipeline automation, I build systems that turn marketing spend into predictable revenue.',
    href: '/gtm',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    description: 'Intelligent workflows that eliminate repetitive tasks. Custom AI agents, data pipelines, and automated decision systems that scale operations.',
    href: '/automation',
  },
  {
    icon: '🏗️',
    title: 'Systems Architecture',
    description: 'Designing for scale from day one. Event-driven architectures, modular systems, and infrastructure that grows with your business.',
    href: '/architecture',
  },
];

const featuredWork = [
  {
    slug: 'bulb-ai',
    tag: 'GTM System',
    title: 'BulbAI Analytics Platform',
    description: 'AI-powered analytics platform transforming raw data into actionable GTM insights.',
    emoji: '💡',
  },
  {
    slug: 'supersales',
    tag: 'Automation',
    title: 'SuperSales Strategist',
    description: 'Automated revenue operations system processing thousands of leads monthly.',
    emoji: '📊',
  },
  {
    slug: 'creator-os',
    tag: 'Full Stack',
    title: 'CreatorOS',
    description: 'Creative operating system automating content research-to-script workflow.',
    emoji: '🎨',
  },
  {
    slug: 'smart-buy',
    tag: 'AI Agent',
    title: 'SmartBuy Assistant',
    description: 'Intelligent purchasing agent that automates procurement decisions.',
    emoji: '🛒',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>Available for projects</span>
          <h1 className={styles.heroTitle}>
            I build <span className={styles.heroTitleAccent}>AI-powered</span> GTM, revenue, and operations systems that scale.
          </h1>
          <p className={styles.heroSubtitle}>
            GTM Engineer & AI Automation Specialist. I design and implement systems that transform how businesses acquire customers and scale operations.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/work" className={styles.ctaPrimary}>
              View Case Studies
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/contact" className={styles.ctaSecondary}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <div className={styles.servicesContent}>
          <span className={styles.sectionLabel}>What I Do</span>
          <h2 className={styles.sectionTitle}>Building systems that drive growth</h2>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.title} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
                <Link href={service.href} className={styles.serviceLink}>
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className={styles.featured}>
        <div className={styles.featuredContent}>
          <div className={styles.featuredHeader}>
            <div>
              <span className={styles.sectionLabel}>Featured Work</span>
              <h2 className={styles.sectionTitle}>Selected case studies</h2>
            </div>
            <Link href="/work" className={styles.viewAllLink}>
              View all projects
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className={styles.featuredGrid}>
            {featuredWork.map((work) => (
              <Link key={work.slug} href={`/work/${work.slug}`} className={styles.workCard}>
                <div className={`project-cover ${styles.workCardImage}`} data-project={work.slug}>
                  {work.emoji}
                </div>
                <div className={styles.workCardContent}>
                  <span className={styles.workCardTag}>{work.tag}</span>
                  <h3 className={styles.workCardTitle}>{work.title}</h3>
                  <p className={styles.workCardDescription}>{work.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export interface CaseStudy {
    slug: string;
    title: string;
    subtitle: string;
    category: string;
    emoji: string;
    overview: {
        problem: string;
        solution: string;
        impact: string[];
    };
    technologies: string[];
    features: string[];
    sections: {
        title: string;
        content: string;
    }[];
}

export const caseStudies: CaseStudy[] = [
    {
        slug: 'bulb-ai',
        title: 'BulbAI Analytics',
        subtitle: 'Transforming raw data into actionable GTM insights with AI.',
        category: 'GTM System',
        emoji: '💡',
        overview: {
            problem: 'The client struggled with fragmented data across marketing, sales, and product tools, making it impossible to attribute revenue or optimize their GTM strategy effectively.',
            solution: 'Built a centralized analytics platform that ingests data from 5+ sources, normalizes it, and uses AI to identify revenue opportunities and churn risks.',
            impact: [
                '30% increase in lead-to-opportunity conversion',
                'Reduced reporting time from 10 hours/week to real-time',
                'Identified $2M in pipeline at risk of churn'
            ]
        },
        technologies: ['Python', 'PostgreSQL', 'Next.js', 'dbt', 'OpenAI API'],
        features: ['Multi-touch Attribution', 'Churn Prediction', 'Automated Reporting', 'Natural Language Querying'],
        sections: [
            {
                title: 'The Challenge',
                content: 'Data was siloed in HubSpot, Stripe, Google Ads, and Mixpanel. The revenue operations team spent hours manually stitching spreadsheets together, leading to errors and stale data.'
            },
            {
                title: 'System Architecture',
                content: 'We implemented a modern data stack with Airbyte for extraction, dbt for transformation, and a custom Python backend for the AI logic. The frontend provides interactive dashboards and a chat interface for querying data.'
            },
            {
                title: 'AI Implementation',
                content: 'The core innovation was using LLMs to classify unstructured sales notes and customer feedback, correlating qualitative data with quantitative usage metrics to score account health.'
            }
        ]
    },
    {
        slug: 'supersales',
        title: 'SuperSales Strategist',
        subtitle: 'Automated revenue operations for high-volume lead processing.',
        category: 'Automation',
        emoji: '📊',
        overview: {
            problem: 'A high-growth agency was drowning in leads but failing to follow up quickly. Manual qualification was slow and inconsistent.',
            solution: 'Designed an automated revenue engine that scores leads instantly, routes them to the right rep, and triggers personalized nurture sequences.',
            impact: [
                'Response time reduced from 4 hours to 2 minutes',
                'Lead capacity increased by 5x without adding headcount',
                'Conversion rate improved by 25%'
            ]
        },
        technologies: ['n8n', 'HubSpot', 'Slack', 'OpenAI', 'PostgreSQL'],
        features: ['Instant Lead Scoring', 'Smart Routing', 'Automated Nurture', 'Slack Notifications'],
        sections: [
            {
                title: 'The Challenge',
                content: 'Leads were falling through the cracks. The sales team was overwhelmed with tire-kickers, while high-value prospects went cold waiting for a response.'
            },
            {
                title: 'The Solution',
                content: 'We built an event-driven architecture using n8n webhooks. When a lead arrives, it is enriched with Clearbit data, scored using a custom algorithm, and routed via Slack to the best available rep.'
            }
        ]
    },
    {
        slug: 'creator-os',
        title: 'CreatorOS',
        subtitle: 'A creative operating system to cure Blank Page Syndrome.',
        category: 'Full Stack App',
        emoji: '🎨',
        overview: {
            problem: 'Content creators spend 80% of their time researching and organizing, leaving little energy for actual creation.',
            solution: 'Developed a comprehensive "Operating System" for creators that automates the research-to-script workflow using a 4-bucket information architecture.',
            impact: [
                'Research time cut by 60%',
                'Consistent content output increased by 2x',
                'Seamless workflow from idea to script'
            ]
        },
        technologies: ['Next.js', 'Supabase', 'Tailwind', 'LangChain', 'TipTap'],
        features: ['Research Engine', 'Idea Signal Board', 'Scripting Studio', 'Content Calendar'],
        sections: [
            {
                title: 'Concept',
                content: 'CreatorOS is based on the philosophy of "Input -> Process -> Output". It organizes information into Inbox, Knowledge, Projects, and Archives, streamlining the creative process.'
            },
            {
                title: 'Architecture',
                content: 'The app uses a Supabase backend for real-time data sync. The frontend features a rich-text editor (TipTap) integrated with AI assistants that help expand bullet points into full scripts.'
            }
        ]
    },
    {
        slug: 'smart-buy',
        title: 'SmartBuy Assistant',
        subtitle: 'Intelligent procurement agent for automated purchasing.',
        category: 'AI Agent',
        emoji: '🛒',
        overview: {
            problem: 'Procurement teams waste hours comparing prices and checking vendor compliance for small purchases.',
            solution: 'Created an autonomous agent that takes a request, scrapes vendor sites for pricing/availability, checks compliance rules, and prepares a purchase order.',
            impact: [
                'Procurement cycle time reduced by 80%',
                '15% average cost savings per order',
                '100% compliance adherence'
            ]
        },
        technologies: ['Python', 'Selenium', 'LangChain', 'FastAPI'],
        features: ['Vendor Scraping', 'Compliance Check', 'Price Comparison', 'Auto-PO Generation'],
        sections: [
            {
                title: 'How it Works',
                content: 'The agent receives a request via Slack. It parses the requirement, identifies approved vendors, and launches headless browsers to fetch real-time pricing and stock.'
            }
        ]
    }
];

export function getCaseStudy(slug: string) {
    return caseStudies.find(study => study.slug === slug);
}

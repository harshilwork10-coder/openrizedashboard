import PageHero from '../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './industries.module.css';

export const metadata = {
    title: 'Industries We Serve | Openrize',
    description: 'We offer specialized digital growth systems for restaurants, retail small businesses, and professional service companies.',
};

const industriesList = [
    {
        id: 'small-business',
        title: 'Small Business & Retail Owners',
        persona: 'Persona A',
        icon: '🛍️',
        painPoints: [
            'Outdated or slow-loading website showing poor brand image.',
            'Struggling to acquire consistent leads or traffic locally.',
            'Few online reviews, making search visibility and trust low.'
        ],
        solution: 'High-converting custom Web Design, local SEO setup, and automated ReviewManagement SaaS invites.',
        ctaText: 'Book Consultation',
        ctaLink: '/contact?reason=consultation'
    },
    {
        id: 'restaurants',
        title: 'Restaurants, Cafes & Bars',
        persona: 'Persona B',
        icon: '🍽️',
        painPoints: [
            'Inefficient tables, orders, or delivery booking systems.',
            'Paying high commission fees to third-party delivery apps.',
            'Lacking a automated database of repeating visitors for rewards.'
        ],
        solution: 'Turnkey Foodies POS setup, integrated commission-free online ordering, and table mapping.',
        ctaText: 'Request Demo',
        ctaLink: '/contact?reason=demo'
    },
    {
        id: 'professional-services',
        title: 'Professional Services',
        persona: 'Persona C',
        icon: '💼',
        painPoints: [
            'Spending hours daily copying data between sheets and invoicing.',
            'Poor automated lead nurturing, causing potential clients to fall off.',
            'Disjointed scheduling tools leading to missed client meetings.'
        ],
        solution: 'Custom workflow automation (CRM routing, automated invoicing) and seamless calendar booking integrations.',
        ctaText: 'Schedule Strategy Call',
        ctaLink: '/contact?reason=strategy-call'
    }
];

export default function IndustriesPage() {
    return (
        <main>
            <PageHero
                title="Industries We Serve"
                description="Tailored digital solutions built specifically to solve your industry-specific bottlenecks and fuel growth."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.grid}>
                    {industriesList.map((industry) => (
                        <div key={industry.id} className={styles.card} id={industry.id}>
                            <div className={styles.headerInfo}>
                                <span className={styles.icon}>{industry.icon}</span>
                                <div>
                                    <span className={styles.personaBadge}>{industry.persona} Target</span>
                                    <h2 className={styles.title}>{industry.title}</h2>
                                </div>
                            </div>

                            <div className={styles.content}>
                                <h3>Common Pain Points:</h3>
                                <ul className={styles.painList}>
                                    {industry.painPoints.map((point, index) => (
                                        <li key={index}>✗ {point}</li>
                                    ))}
                                </ul>

                                <h3>Our Tailored Solution:</h3>
                                <p className={styles.solutionText}>{industry.solution}</p>
                            </div>

                            <div className={styles.actions}>
                                <Link href={industry.ctaLink} className="btn">
                                    {industry.ctaText}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}

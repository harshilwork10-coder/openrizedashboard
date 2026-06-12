'use client';

import { motion } from 'framer-motion';
import styles from './WhoWeHelp.module.css';
import Link from 'next/link';
import { trackEvent } from '../../lib/analytics';

const industries = [
    {
        title: 'Restaurants',
        icon: '🍽️',
        pain: 'UberEats commissions & kitchen order delays.',
        solution: 'Foodies POS QR codes & free ordering app.',
        link: '/industries/restaurants'
    },
    {
        title: 'Retail Stores',
        icon: '🛍️',
        pain: 'Slow checkout speeds & low Google rating counts.',
        solution: 'Custom Next.js stores & automated reviews.',
        link: '/industries/retail'
    },
    {
        title: 'Healthcare Clinics',
        icon: '🏥',
        pain: 'Booking coordinator hours & HIPAA compliance.',
        solution: 'Appointment schedulers & secure patient portals.',
        link: '/industries/healthcare'
    },
    {
        title: 'Logistics & Trade',
        icon: '📦',
        pain: 'Manual cargo updates & custom holds delays.',
        solution: 'Carrier API tracking & status SMS alerts.',
        link: '/industries/logistics'
    },
    {
        title: 'Immigration Experts',
        icon: '💼',
        pain: 'Visa documentation review bottleneck.',
        solution: 'Client document upload checkmarks portals.',
        link: '/industries/immigration'
    },
    {
        title: 'Professional Services',
        icon: '🏢',
        pain: 'Outstanding invoicing reminders & scattered leads.',
        solution: 'Custom CRM workflows & billing integrations.',
        link: '/industries/professional-services'
    }
];

export default function WhoWeHelp() {
    const handleIndustryClick = (title) => {
        trackEvent('industry_card_click', { industry: title });
    };

    return (
        <section className={styles.section} id="industries">
            <div className="container">
                <div className={styles.content}>
                    <motion.p
                        className={styles.eyebrow}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Target Segments
                    </motion.p>
                    <motion.h2
                        className="text-gradient"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Industries We Serve
                    </motion.h2>
                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        We build custom, industry-specific workflows and POS systems to eliminate manual administrative overhead.
                    </motion.p>

                    <div className={styles.grid}>
                        {industries.map((item, index) => (
                            <motion.div
                                key={index}
                                className={styles.card}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => handleIndustryClick(item.title)}
                            >
                                <span className={styles.icon}>{item.icon}</span>
                                <h3>{item.title}</h3>
                                <div className={styles.cardDetail}>
                                    <p><strong>Pain Point:</strong> {item.pain}</p>
                                    <p><strong>Solution:</strong> {item.solution}</p>
                                </div>
                                <Link href={item.link} className={styles.cardLink}>
                                    View Industry Work →
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

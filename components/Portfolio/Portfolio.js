'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './Portfolio.module.css';
import Link from 'next/link';
import { caseStudies } from '../../lib/case-studies';
import { trackEvent } from '../../lib/analytics';

// Filter for exactly the 5 featured case studies requested
const featuredSlugs = ['matrix-visas', 'foodies-choice', 'aura-reviews', 'globalbridge-logistics', 'best-fintech'];
const featuredProjects = caseStudies.filter(study => featuredSlugs.includes(study.slug));

export default function Portfolio() {
    useEffect(() => {
        // Track view of the case studies section on mount
        trackEvent('case_study_view', { section: 'Homepage Featured List' });
    }, []);

    const handleCaseClick = (clientName, slug) => {
        trackEvent('case_study_click', {
            client: clientName,
            slug: slug
        });
    };

    return (
        <section className={styles.section} id="portfolio">
            <div className="container">
                <div className={styles.header}>
                    <motion.p
                        className={styles.eyebrow}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Case Studies
                    </motion.p>
                    <motion.h2
                        className="text-gradient"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Real Systems. Measurable Results.
                    </motion.h2>
                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Explore how we build trust, authority, and automation for restaurants, retail, and financial service firms.
                    </motion.p>
                </div>

                <div className={styles.grid}>
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className={styles.cardHeader}>
                                <span className={styles.industryTag}>{project.industry}</span>
                                <h3>{project.client}</h3>
                            </div>

                            <div className={styles.cardBody}>
                                <div className={styles.itemDetail}>
                                    <strong>Challenge:</strong>
                                    <p>{project.challenge}</p>
                                </div>
                                <div className={styles.itemDetail}>
                                    <strong>Solution:</strong>
                                    <p>{project.solution}</p>
                                </div>
                                <div className={styles.itemDetail}>
                                    <strong>Results:</strong>
                                    <p className={styles.resultText}>{project.results}</p>
                                </div>

                                <div className={styles.techStack}>
                                    {project.technology.map((tech, i) => (
                                        <span key={i} className={styles.tag}>{tech}</span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.cardActions}>
                                <Link 
                                    href={`/case-studies/${project.slug}`}
                                    className="btn"
                                    onClick={() => handleCaseClick(project.client, project.slug)}
                                    style={{ width: '100%', textAlign: 'center' }}
                                >
                                    Read Case Study
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

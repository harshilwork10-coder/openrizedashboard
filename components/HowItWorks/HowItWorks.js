'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './HowItWorks.module.css';

const steps = [
    {
        number: "01",
        title: "Discover",
        desc: "We analyze your current website, systems, and online reputation to find hidden operational bottlenecks."
    },
    {
        number: "02",
        title: "Plan",
        desc: "We build a detailed implementation blueprint customized for your business, detailing workflows and timelines."
    },
    {
        number: "03",
        title: "Build",
        desc: "Our engineers configure modern digital solutions, integrate APIs, and code custom Next.js storefronts."
    },
    {
        number: "04",
        title: "Launch",
        desc: "We thoroughly test system operations across viewports and launch your new automated workflows."
    },
    {
        number: "05",
        title: "Support",
        desc: "We offer continuous 24/7 security scans, daily backups, and prompt developer support."
    }
];

export default function HowItWorks() {
    return (
        <section className={styles.section} id="how-it-works">
            <div className="container">
                <div className={styles.header}>
                    <motion.h2
                        className="text-gradient"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Our Process Timeline
                    </motion.h2>
                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        How we differentiate Openrize from generic agencies and protect your systems.
                    </motion.p>
                </div>

                <div className={styles.stepsContainer}>
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            className={styles.stepCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 + idx * 0.1 }}
                        >
                            <div className={styles.cardNumber}>{step.number}</div>
                            <h3 className={styles.cardTitle}>{step.title}</h3>
                            <p className={styles.cardDesc}>{step.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className={styles.ctaWrapper}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                >
                    <Link href="/contact" className={`btn ${styles.ctaButton}`}>
                        Partner With Us Today
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

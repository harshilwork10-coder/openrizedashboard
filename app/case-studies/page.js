import PageHero from '../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './case-studies.module.css';
import { caseStudies } from '../../lib/case-studies';

export const metadata = {
    title: 'Case Studies | Openrize Solutions',
    description: 'See how Openrize helps local businesses, restaurants, and SMBs increase revenue, reviews, and automation through real-world case studies.',
};

export default function CaseStudiesPage() {
    return (
        <main>
            <PageHero
                title="Case Studies"
                description="Real problems. Structured digital solutions. Measurable business results."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.studiesStack}>
                    {caseStudies.map((study, idx) => (
                        <div key={idx} className={styles.studyCard}>
                            <div className={styles.imageCol} style={{ backgroundImage: `url(${study.screenshot || '/portfolio-foodies.png'})` }}>
                                <div className={styles.imageOverlay} />
                                <div className={styles.tagsContainer}>
                                    {study.technology.slice(0, 3).map((tag, i) => (
                                        <span key={i} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.contentCol}>
                                <h2 className={styles.title}>{study.client}</h2>
                                <p className={styles.subtitle}>{study.industry} — {study.category}</p>

                                <div className={styles.metricGrid}>
                                    <div className={styles.metricBox}>
                                        <h4>The Problem</h4>
                                        <p>{study.challenge}</p>
                                    </div>
                                    <div className={styles.metricBox}>
                                        <h4>The Solution</h4>
                                        <p>{study.solution}</p>
                                    </div>
                                    <div className={`${styles.metricBox} ${styles.resultBox}`}>
                                        <h4>The Result</h4>
                                        <p><strong>{study.results}</strong></p>
                                    </div>
                                </div>

                                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                    <Link href={`/case-studies/${study.slug}`} className="btn">
                                        Read Case Study
                                    </Link>
                                    <Link 
                                        href={study.ctaLink} 
                                        className="btn"
                                        style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                                    >
                                        {study.ctaText}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}

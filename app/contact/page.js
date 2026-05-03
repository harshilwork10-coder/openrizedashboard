import PageHero from '../../components/PageHero/PageHero';
import styles from './contact.module.css';
import ContactForm from '../../components/ContactForm/ContactForm';
import Link from 'next/link';

const CONTACT_EMAIL = 'openrize@gmail.com';
const PHONE_DISPLAY = '+1 (224) 377 9143';
const PHONE_TEL = '+12243779143';

export const metadata = {
    title: 'Contact Openrize | Support, Sales & Pricing',
    description:
        'Contact Openrize for POS support, demos, and custom quotes. Email openrize@gmail.com or call +1 (224) 377 9143.',
};

export default function ContactPage() {
    return (
        <>
            <PageHero
                title="Contact Openrize"
                description="Get in touch for support, demos, or a tailored quote. We help businesses look premium, operate smarter, and scale faster."
                backgroundImage="/about-tech-office.png"
            />
            <section className="container" style={{ padding: '4rem 0 6rem' }}>
                <div className={styles.grid}>
                    <div>
                        <div className={styles.globeWrapper}>
                            <div className={styles.globeInner}>
                                <img src="/contact-tech.png" alt="Global Tech Communication" className={styles.globeImage} />
                            </div>
                        </div>

                        <p className={styles.lead}>
                            Reach out for product questions, support, demos, or pricing—we scope every project individually
                            and do not publish fixed rate cards.
                        </p>

                        <h3 className={styles.sectionHeading}>Email &amp; phone</h3>
                        <div className={styles.contactCards}>
                            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.contactCard}>
                                <span className={styles.contactLabel}>Email</span>
                                <span className={styles.contactValue}>{CONTACT_EMAIL}</span>
                                <span className={styles.contactHint}>Best for project details and pricing questions.</span>
                            </a>
                            <a href={`tel:${PHONE_TEL}`} className={styles.contactCard}>
                                <span className={styles.contactLabel}>Phone</span>
                                <span className={styles.contactValue}>{PHONE_DISPLAY}</span>
                                <span className={styles.contactHint}>Call for availability and estimates.</span>
                            </a>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 className={styles.sectionHeading}>Also available</h3>
                            <p style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                <span style={{ marginRight: '1rem', color: 'var(--accent-blue)' }}>🌐</span>
                                www.openrize.com
                            </p>
                            <p style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}>
                                <span style={{ marginRight: '1rem', color: 'var(--accent-blue)' }}>#</span>
                                Live chat on this site (when available)
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                            <Link href="/demo" className="btn">
                                Request demo
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h2 className={styles.formHeading}>Send a message</h2>
                        <p className={styles.formIntro}>Use the form for general inquiries or quote requests—we will respond with next steps.</p>
                        <ContactForm />
                    </div>
                </div>
            </section>
        </>
    );
}

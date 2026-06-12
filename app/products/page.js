'use client';

import { useEffect } from 'react';
import PageHero from '../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './products.module.css';
import { trackEvent } from '../../lib/analytics';

export default function ProductsPage() {
    useEffect(() => {
        trackEvent('products_page_view', { page: 'Products Catalog' });
    }, []);

    const handleTracker = (eventName, params = {}) => {
        trackEvent(eventName, params);
    };

    const productsSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": [
            {
                "@type": "Product",
                "name": "ReviewManagement",
                "description": "A SaaS platform that helps businesses collect, monitor, and respond to reviews at scale.",
                "offers": {
                    "@type": "AggregateOffer",
                    "lowPrice": "49",
                    "highPrice": "199",
                    "priceCurrency": "USD"
                }
            },
            {
                "@type": "Product",
                "name": "Foodies POS",
                "description": "Restaurant growth platform focused on POS, loyalty, ordering, and analytics.",
                "offers": {
                    "@type": "Offer",
                    "price": "3000",
                    "priceCurrency": "USD"
                }
            },
            {
                "@type": "Product",
                "name": "AI Marketing Studio",
                "description": "AI-powered marketing platform that generates audits, content, and campaigns.",
                "offers": {
                    "@type": "AggregateOffer",
                    "lowPrice": "29",
                    "highPrice": "199",
                    "priceCurrency": "USD"
                }
            },
            {
                "@type": "Product",
                "name": "Buddy I Know A Guy",
                "description": "Referral marketplace connecting service providers and customers."
            }
        ]
    };

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
            />
            <PageHero
                title="Our Platforms & Products"
                description="Engineered software and project-based solutions designed to build recurring revenue, streamline checkout speeds, and automate marketing."
                backgroundImage="/services-tech.png"
            />

            {/* ReviewManagement SaaS */}
            <section className={styles.productSection} id="review-management">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.infoCol}>
                            <span className={styles.badge}>SaaS Platform</span>
                            <h2>ReviewManagement</h2>
                            <p className={styles.tagline}>A SaaS platform that helps businesses collect, monitor, and respond to reviews at scale.</p>
                            
                            <div style={{ marginBottom: '1.5rem' }}>
                                <strong>Target Users:</strong> Small businesses, Multi-location businesses, Agencies.
                            </div>

                            <h3>Core Features</h3>
                            <ul className={styles.featureList}>
                                <li><strong>Review Monitoring:</strong> Track new ratings across Google, Yelp, and Facebook in one panel.</li>
                                <li><strong>AI Review Replies:</strong> Generate contextual replies automatically based on positive or negative keywords.</li>
                                <li><strong>Review Requests:</strong> Auto-send review request invitations via SMS/Email after transactions.</li>
                                <li><strong>Reputation Analytics:</strong> Monitor sentiment patterns and monthly review growth indicators.</li>
                                <li><strong>Multi-location Support:</strong> Aggregated dashboards for multi-unit brands and franchise operations.</li>
                            </ul>

                            <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <strong>User Journey:</strong> Landing Page → Demo Request → Trial → Subscription
                            </div>

                            <div className={styles.pricing}>
                                <h4>Tiered Pricing Plans</h4>
                                <div className={styles.pricingRow}>
                                    <div><strong>Starter:</strong> $49/mo (Standard SMS requests & QR codes)</div>
                                    <div><strong>Growth:</strong> $99/mo (AI responses & email sequences)</div>
                                    <div><strong>Agency:</strong> $199/mo (Multi-location dashboards & branding)</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Link 
                                    href="/contact?reason=review-demo" 
                                    className="btn"
                                    onClick={() => handleTracker('demo_request', { product: 'ReviewManagement' })}
                                >
                                    Request Demo
                                </Link>
                                <Link 
                                    href="/contact?reason=review-trial" 
                                    className="btn"
                                    style={{ background: 'var(--accent-purple)', borderColor: 'var(--accent-purple)' }}
                                    onClick={() => handleTracker('trial_signup', { product: 'ReviewManagement' })}
                                >
                                    Start 14-Day Free Trial
                                </Link>
                                <Link 
                                    href="/contact?reason=review-subscription" 
                                    className="btn"
                                    style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                                    onClick={() => handleTracker('subscription_started', { product: 'ReviewManagement' })}
                                >
                                    Subscribe Now
                                </Link>
                            </div>
                        </div>
                        <div className={styles.visualCol}>
                            <div className={styles.dashboardMockup}>
                                <div className={styles.mockupHeader}>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.mockupTitle}>ReviewManagement Dashboard</span>
                                </div>
                                <div className={styles.mockupContent}>
                                    <div className={styles.statGrid}>
                                        <div className={styles.statBox}><h5>Google Rating</h5><p>4.8 ★</p></div>
                                        <div className={styles.statBox}><h5>Total Invites</h5><p>1,240</p></div>
                                        <div className={styles.statBox}><h5>Response Rate</h5><p>32%</p></div>
                                    </div>
                                    <div className={styles.recentActivity}>
                                        <h5>Recent Reviews</h5>
                                        <p>⭐⭐⭐⭐⭐ "Amazing service! Got a text invite right after checkout." — Sarah L.</p>
                                        <p>⭐⭐⭐⭐⭐ "Simple interface. Highly recommend." — James K.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Foodies POS */}
            <section className={styles.lightProductSection} id="foodies-pos">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.visualCol}>
                            <div className={styles.posMockup}>
                                <div className={styles.mockupHeader}>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.mockupTitle}>Foodies POS Table Map</span>
                                </div>
                                <div className={styles.posGrid}>
                                    <div className={styles.posTableActive}>Table 1 (Active)</div>
                                    <div className={styles.posTable}>Table 2 (Empty)</div>
                                    <div className={styles.posTableActive}>Table 3 (Active)</div>
                                    <div className={styles.posTable}>Table 4 (Empty)</div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.infoCol}>
                            <span className={styles.badge}>Hospitality Platform</span>
                            <h2>Foodies POS</h2>
                            <p className={styles.tagline}>Restaurant growth platform focused on POS, loyalty, ordering, and analytics.</p>
                            
                            <div style={{ marginBottom: '1.5rem' }}>
                                <strong>Target Users:</strong> Restaurants, Cafes, Food Trucks, Franchises.
                            </div>

                            <h3>Core Features</h3>
                            <ul className={styles.featureList}>
                                <li><strong>POS Integration:</strong> Lightning-fast checkout registers with custom layout floor mapping.</li>
                                <li><strong>Inventory:</strong> Real-time case-to-bottle splits, purchase orders, and low-stock alerts.</li>
                                <li><strong>Loyalty Program:</strong> Collect customer contacts and credit reward points automatically.</li>
                                <li><strong>Kitchen Display:</strong> Route tickets directly to kitchen display monitors in real-time.</li>
                                <li><strong>Online Ordering:</strong> Commission-free mobile-friendly online menus that link to registers.</li>
                                <li><strong>Reporting:</strong> Unified transactions, labor costs, and tax worksheets.</li>
                            </ul>

                            <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <strong>User Journey:</strong> Product Page → Demo → Consultation → Proposal
                            </div>

                            <div className={styles.pricing}>
                                <h4>Project Integration Investment</h4>
                                <div className={styles.pricingRow}>
                                    <div><strong>Project Fee:</strong> $3,000 - $15,000 (Turnkey configuration, mapping & hardware)</div>
                                    <div><strong>Support Fee:</strong> $79 - $149/mo (Register licensing & cloud reporting)</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <Link 
                                    href="/contact?reason=pos-demo" 
                                    className="btn"
                                    onClick={() => handleTracker('demo_request', { product: 'Foodies POS' })}
                                >
                                    Book POS Demo
                                </Link>
                                <Link 
                                    href="/contact?reason=pos-pricing" 
                                    className="btn"
                                    style={{ background: 'var(--accent-purple)', borderColor: 'var(--accent-purple)' }}
                                    onClick={() => handleTracker('pricing_request', { product: 'Foodies POS' })}
                                >
                                    Request Pricing
                                </Link>
                                <Link 
                                    href="/contact?reason=pos-consultation" 
                                    className="btn"
                                    style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                                    onClick={() => handleTracker('consultation_booked', { product: 'Foodies POS' })}
                                >
                                    Schedule Consultation
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Marketing Studio */}
            <section className={styles.productSection} id="marketing-studio">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.infoCol}>
                            <span className={styles.badge}>SaaS Studio</span>
                            <h2>AI Marketing Studio</h2>
                            <p className={styles.tagline}>AI-powered marketing platform that generates audits, content, and campaigns.</p>
                            
                            <div style={{ marginBottom: '1.5rem' }}>
                                <strong>Target Users:</strong> Agencies, Consultants, Small Businesses.
                            </div>

                            <h3>Core Modules</h3>
                            <ul className={styles.featureList}>
                                <li><strong>URL Audit:</strong> Crawl any website URL to extract brand identifiers and messaging gaps.</li>
                                <li><strong>SEO Audit:</strong> Automatically identify missing header tags, metadata, and internal link loops.</li>
                                <li><strong>Blog Generator:</strong> Create SEO-optimized blogs matched to your target search terms.</li>
                                <li><strong>Social Content Generator:</strong> Instantly output LinkedIn posts, Twitter threads, and Instagram captions.</li>
                                <li><strong>Ad Copy Generator:</strong> Output multi-variant ad copies using AIDA and PAS marketing frameworks.</li>
                            </ul>

                            <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <strong>User Journey:</strong> Website → Audit → Account Creation → Subscription
                            </div>

                            <div className={styles.pricing}>
                                <h4>Subscription Plans</h4>
                                <div className={styles.pricingRow}>
                                    <div><strong>Starter:</strong> $29/mo (Ad copy variations & headline testing)</div>
                                    <div><strong>Pro:</strong> $99/mo (Full blog outlines & custom tone profiles)</div>
                                    <div><strong>Agency:</strong> $199/mo (Multi-brand portals & bulk API generation)</div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <button 
                                    className="btn"
                                    onClick={() => handleTracker('audit_generated', { product: 'AI Marketing Studio' })}
                                >
                                    Generate Free Audit
                                </button>
                                <Link 
                                    href="/contact?reason=marketing-signup" 
                                    className="btn"
                                    style={{ background: 'var(--accent-purple)', borderColor: 'var(--accent-purple)' }}
                                    onClick={() => handleTracker('signup_started', { product: 'AI Marketing Studio' })}
                                >
                                    Create Account
                                </Link>
                                <Link 
                                    href="/contact?reason=marketing-subscription" 
                                    className="btn"
                                    style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                                    onClick={() => handleTracker('subscription_started', { product: 'AI Marketing Studio' })}
                                >
                                    Subscribe Now
                                </Link>
                            </div>
                        </div>
                        <div className={styles.visualCol}>
                            <div className={styles.studioMockup}>
                                <div className={styles.mockupHeader}>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.mockupTitle}>AI Marketing Studio</span>
                                </div>
                                <div className={styles.mockupContent}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Input URL: https://openrize.com/services</p>
                                    <div className={styles.aiResultBox}>
                                        <h5>AI Hook Outputs (AIDA Model):</h5>
                                        <p><strong>Attention:</strong> Stop wasting 10 hours weekly copying data between sheets manually!</p>
                                        <p><strong>Interest:</strong> Openrize builds secure automated workflows that connect your CRM, invoice lists, and booking tools.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Buddy I Know A Guy */}
            <section className={styles.lightProductSection} id="buddy-network">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.visualCol}>
                            <div className={styles.directoryMockup}>
                                <div className={styles.mockupHeader}>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.mockupTitle}>Buddy Vetted Network</span>
                                </div>
                                <div className={styles.directoryList}>
                                    <div className={styles.directoryItem}>🟢 <strong>Customs Sourcing:</strong> GlobalBridge Supply</div>
                                    <div className={styles.directoryItem}>🟢 <strong>Bridal Wear:</strong> Ethnic Elegance Store</div>
                                    <div className={styles.directoryItem}>🟢 <strong>Visa Consultancy:</strong> Matrix Immigration</div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.infoCol}>
                            <span className={styles.badge}>Referral Marketplace</span>
                            <h2>Buddy I Know A Guy</h2>
                            <p className={styles.tagline}>Referral marketplace connecting service providers and customers.</p>
                            
                            <div style={{ marginBottom: '1.5rem' }}>
                                <strong>Target Users:</strong> Local Businesses, Contractors, Service Providers, Consumers.
                            </div>

                            <h3>Core Features</h3>
                            <ul className={styles.featureList}>
                                <li><strong>Referral Listings:</strong> Showcase verified companies in a searchable regional marketplace.</li>
                                <li><strong>Categories:</strong> Filter specialists by trade, reviews, locations, and pricing models.</li>
                                <li><strong>Profiles:</strong> Custom dashboard highlighting client history, active ratings, and tech compliance.</li>
                                <li><strong>Lead Requests:</strong> Seamless inquiry portal that routes customer queries to matching specialists.</li>
                                <li><strong>Reviews:</strong> Unbiased transaction-linked reviews preventing fraudulent ratings.</li>
                            </ul>

                            <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                <strong>User Journey:</strong> Browse → Submit Request → Match → Referral
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                                <button 
                                    className="btn"
                                    onClick={() => handleTracker('referral_request', { product: 'Buddy Network' })}
                                >
                                    Submit Lead Request
                                </button>
                                <button 
                                    className="btn"
                                    style={{ background: 'var(--accent-purple)', borderColor: 'var(--accent-purple)' }}
                                    onClick={() => handleTracker('profile_view', { product: 'Buddy Network' })}
                                >
                                    View Specialist Profile
                                </button>
                                <Link 
                                    href="/contact?reason=buddy-network-access" 
                                    className="btn"
                                    style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                                    onClick={() => handleTracker('contact_request', { product: 'Buddy Network' })}
                                >
                                    Send Contact Request
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

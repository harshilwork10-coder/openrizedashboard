'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './FreeAuditCTA.module.css';
import { trackEvent } from '../../lib/analytics';

export default function FreeAuditCTA() {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState("idle"); // idle, submitting, success, error

    const handleHubSpotSync = (formData) => {
        // Simulated HubSpot CRM lead ingestion routing trigger
        console.log("[CRM HubSpot Sync] Creating contact...", {
            email: formData.get("email"),
            name: formData.get("name"),
            company: formData.get("company"),
            phone: formData.get("phone"),
            lead_source: 'Homepage Final CTA Form',
            assigned_owner: 'Auto Assigned - Growth Director',
            send_followup: true
        });
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        setStatus("submitting");
        setResult("Sending...");

        const formData = new FormData(event.target);
        formData.append("access_key", "db435dff-63af-4161-95cd-deaa6f1a91e9");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setResult("Message Sent Successfully!");
                setStatus("success");
                
                // Track Conversion analytics
                trackEvent('form_submit', {
                    name: formData.get("name"),
                    email: formData.get("email"),
                    company: formData.get("company")
                });
                
                trackEvent('consultation_booked', {
                    method: 'Homepage Final Form'
                });

                // Trigger CRM Integration flow
                handleHubSpotSync(formData);

                event.target.reset();
            } else {
                console.log("Error", data);
                setResult(data.message);
                setStatus("error");
            }
        } catch (error) {
            console.log("Error", error);
            setResult("An error occurred. Please try again later.");
            setStatus("error");
        }
    };

    return (
        <section className={styles.section} id="final-cta">
            <div className="container">
                <motion.div
                    className={styles.card}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-gradient">Let's Build Something Better</h2>
                    <p className={styles.intro}>Get in touch to schedule a free systems audit, review automation pipelines, and scale your operations.</p>

                    <form onSubmit={onSubmit} className={styles.form}>
                        <div className={styles.formRow}>
                            <div className={styles.inputGroup}>
                                <label htmlFor="cta-name">Name</label>
                                <input type="text" id="cta-name" name="name" placeholder="Your name" required />
                            </div>
                            <div className={styles.inputGroup}>
                                <label htmlFor="cta-email">Email</label>
                                <input type="email" id="cta-email" name="email" placeholder="your@email.com" required />
                            </div>
                        </div>

                        <div className={styles.formRow}>
                            <div className={styles.inputGroup}>
                                <label htmlFor="cta-phone">Phone</label>
                                <input type="tel" id="cta-phone" name="phone" placeholder="+1 (555) 000-0000" />
                            </div>
                            <div className={styles.inputGroup}>
                                <label htmlFor="cta-company">Company</label>
                                <input type="text" id="cta-company" name="company" placeholder="Your business name" required />
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="cta-message">Message</label>
                            <textarea id="cta-message" rows="4" name="message" placeholder="Describe your operational goals..." required></textarea>
                        </div>

                        <div className={styles.actions}>
                            <button
                                type="submit"
                                className="btn"
                                disabled={status === "submitting"}
                                onClick={() => trackEvent('hero_primary_cta_click', { action: 'Final form submit button' })}
                            >
                                {status === "submitting" ? "Sending..." : "Book Consultation"}
                            </button>
                            <a 
                                href="mailto:openrize@gmail.com" 
                                className={styles.secondaryBtn}
                                onClick={() => trackEvent('hero_secondary_cta_click', { action: 'Final email button click' })}
                            >
                                Contact Us
                            </a>
                        </div>

                        {status !== "idle" && (
                            <div style={{ marginTop: '1.5rem', fontWeight: 'bold', color: status === "success" ? 'green' : 'red' }}>
                                {result}
                            </div>
                        )}
                    </form>
                </motion.div>
            </div>
        </section>
    );
}

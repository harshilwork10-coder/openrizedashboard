'use client';

import { useState } from 'react';
import styles from './ContactForm.module.css';
import { trackEvent } from '../../lib/analytics';

export default function ContactForm() {
    const [result, setResult] = useState("");
    const [status, setStatus] = useState("idle"); // idle, submitting, success, error

    const onSubmit = async (event) => {
        event.preventDefault();
        setStatus("submitting");
        setResult("Sending....");

        const formData = new FormData(event.target);
        const inquiryType = formData.get("inquiry_type");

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
                
                // Analytics Conversion tracking
                trackEvent('form_submit', {
                    inquiry_type: inquiryType,
                    conversion_label: 'Contact Form Success'
                });
                trackEvent('form_submission', {
                    inquiry_type: inquiryType,
                    conversion_label: 'Contact Form Success'
                });
                if (inquiryType.includes('Demo') || inquiryType.includes('POS')) {
                    trackEvent('demo_request', { product: inquiryType });
                } else {
                    trackEvent('consultation_booked', { service: inquiryType });
                    trackEvent('consultation_booking', { service: inquiryType });
                }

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
        <form onSubmit={onSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
                <label>Name</label>
                <input type="text" name="name" placeholder="Your name" required />
            </div>
            <div className={styles.inputGroup}>
                <label>Email</label>
                <input type="email" name="email" placeholder="your@email.com" required />
            </div>
            <div className={styles.inputGroup}>
                <label>Phone Number</label>
                <input type="tel" name="phone" placeholder="+1 (555) 000-0000" />
            </div>
            <div className={styles.inputGroup}>
                <label>Inquiry About</label>
                <select name="inquiry_type" required defaultValue="">
                    <option value="" disabled>Select an option</option>
                    <option value="Web Design Project">Web Design Project ($2,500-$15,000)</option>
                    <option value="Workflow Automation Assessment">Workflow Automation Assessment</option>
                    <option value="AI Marketing Studio Trial">AI Marketing Studio Trial ($29-$199/mo)</option>
                    <option value="ReviewManagement SaaS Demo">ReviewManagement SaaS Demo ($49-$199/mo)</option>
                    <option value="Foodies POS Solutions Demo">Foodies POS Solutions Demo ($3,000-$15,000)</option>
                    <option value="Strategy Consulting & Maintenance">Strategy Consulting & Maintenance</option>
                </select>
            </div>
            <div className={styles.inputGroup}>
                <label>Message</label>
                <textarea rows="5" name="message" placeholder="How can we help?" required></textarea>
            </div>

            <button
                type="submit"
                className="btn"
                style={{ width: '100%' }}
                disabled={status === "submitting"}
            >
                {status === "submitting" ? "Sending..." : "Send Message"}
            </button>

            {status !== "idle" && (
                <div style={{ marginTop: '1rem', textAlign: 'center', color: status === "success" ? 'green' : 'red' }}>
                    {result}
                </div>
            )}
        </form>
    );
}

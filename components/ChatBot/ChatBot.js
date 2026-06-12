'use client';

import { useState } from 'react';
import styles from './ChatBot.module.css';

const faqs = [
    {
        question: "What services do you offer?",
        answer: "We focus on AI, Automation, and Growth Solutions: Custom Web Design, Workflow Automation, AI Marketing, Review Management, POS Solutions, and Strategy Consulting. Which area interests you?",
        followUp: [
            { label: "Web Design", response: "We build custom, high-converting websites optimized for search ranking and lead capture. Pricing runs from $2,500 to $15,000." },
            { label: "Workflow Automation", response: "We connect your CRMs, billing, and booking calendars to eliminate manual data entry. Save hours every single week!" },
            { label: "POS Solutions", response: "We deploy turnkey Foodies POS projects ($3,000-$15,000) for restaurants and cafes with floor maps and online ordering." }
        ]
    },
    {
        question: "What is your pricing structure?",
        answer: "We offer both software-as-a-service subscriptions and custom project-based pricing. ReviewManagement is $49-$199/mo, AI Marketing Studio is $29-$199/mo, and Maintenance plans are $99-$499/mo.",
        followUp: [
            { label: "Consultation Call", response: "Schedule a free strategy call! Email openrize@gmail.com or call +1 (224) 377 9143 to align on your project budget." }
        ]
    },
    {
        question: "Tell me about your SaaS products",
        answer: "We build and host proprietary tools: ReviewManagement (boosts your Google map rating via auto-invites) and AI Marketing Studio (creates high-converting ad copy from URLs).",
        followUp: [
            { label: "ReviewManagement", response: "Increase organic leads! Try ReviewManagement starting at $49/mo. Reach out via email to start a 14-day free trial." }
        ]
    },
    {
        question: "How can I contact you?",
        answer: "You can reach us at openrize@gmail.com, call +1 (224) 377 9143, or submit a request directly on our Contact page.",
        followUp: [
            { label: "Email support", response: "Write us at openrize@gmail.com and a systems consultant will respond within 24 hours." }
        ]
    }
];

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: "Hi! 👋 I'm OpenBot. How can I help you today?" }
    ]);
    const [showOptions, setShowOptions] = useState(true);
    const [currentFollowUp, setCurrentFollowUp] = useState([]);

    const handleOptionClick = (faq) => {
        setMessages(prev => [
            ...prev,
            { type: 'user', text: faq.question },
            { type: 'bot', text: faq.answer }
        ]);
        setCurrentFollowUp(faq.followUp || []);
        setShowOptions(false);
    };

    const handleFollowUpClick = (followUp) => {
        setMessages(prev => [
            ...prev,
            { type: 'user', text: followUp.label },
            { type: 'bot', text: followUp.response }
        ]);
        setCurrentFollowUp([]);
    };

    const handleReset = () => {
        setShowOptions(true);
        setCurrentFollowUp([]);
    };

    const handleClose = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* Floating Button */}
            <button
                className={styles.floatingButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Open chat"
            >
                {isOpen ? '✕' : '💬'}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <div className={styles.headerInfo}>
                            <span className={styles.statusDot}></span>
                            <div>
                                <strong>OpenBot</strong>
                                <span className={styles.statusText}>Online 24/7</span>
                            </div>
                        </div>
                        <button onClick={handleClose} className={styles.closeBtn}>✕</button>
                    </div>

                    <div className={styles.messages}>
                        {messages.map((msg, i) => (
                            <div key={i} className={`${styles.message} ${styles[msg.type]}`}>
                                {msg.text}
                            </div>
                        ))}

                        {/* FAQ Options */}
                        {showOptions && (
                            <div className={styles.options}>
                                {faqs.map((faq, i) => (
                                    <button
                                        key={i}
                                        className={styles.optionBtn}
                                        onClick={() => handleOptionClick(faq)}
                                    >
                                        {faq.question}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Follow-up Options */}
                        {currentFollowUp.length > 0 && (
                            <div className={styles.options}>
                                {currentFollowUp.map((fu, i) => (
                                    <button
                                        key={i}
                                        className={styles.optionBtn}
                                        onClick={() => handleFollowUpClick(fu)}
                                    >
                                        {fu.label}
                                    </button>
                                ))}
                                <button
                                    className={styles.resetBtn}
                                    onClick={handleReset}
                                >
                                    ← Back to main menu
                                </button>
                            </div>
                        )}

                        {/* Show reset when no follow-ups */}
                        {!showOptions && currentFollowUp.length === 0 && (
                            <div className={styles.options}>
                                <button
                                    className={styles.resetBtn}
                                    onClick={handleReset}
                                >
                                    ← Ask another question
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBot;

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/logo-v4.png"
                        alt="Openrize Logo"
                        width={220}
                        height={65}
                        priority
                        style={{ width: '100%', height: 'auto', maxHeight: '70px', objectFit: 'contain' }}
                    />
                </Link>

                {/* Mobile Hamburger Button */}
                <button
                    className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Navigation */}
                <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
                    <Link href="/" className={styles.navLink} onClick={closeMenu}>Home</Link>
                    <Link href="/services" className={styles.navLink} onClick={closeMenu}>Services</Link>
                    <Link href="/industries" className={styles.navLink} onClick={closeMenu}>Industries</Link>
                    <Link href="/products" className={styles.navLink} onClick={closeMenu}>Products</Link>
                    <Link href="/case-studies" className={styles.navLink} onClick={closeMenu}>Case Studies</Link>
                    <Link href="/about" className={styles.navLink} onClick={closeMenu}>About</Link>
                    <Link href="/contact" className={styles.navLink} onClick={closeMenu}>Contact</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;

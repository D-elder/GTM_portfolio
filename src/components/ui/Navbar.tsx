'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './Navbar.module.css';

const navItems = [
  { href: '/work', label: 'Work' },
  { href: '/gtm', label: 'GTM Systems' },
  { href: '/automation', label: 'Automation' },
  { href: '/architecture', label: 'Architecture' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <Link href="/" className={styles.logo}>
          Emmanuel<span className={styles.logoAccent}>.</span>
        </Link>
        
        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${
                pathname === item.href ? styles.navLinkActive : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={styles.contactBtn}>
            Contact
          </Link>
        </div>

        <button 
          className={styles.menuToggle}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={styles.navLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link 
          href="/contact" 
          className={styles.contactBtn}
          onClick={() => setMobileMenuOpen(false)}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

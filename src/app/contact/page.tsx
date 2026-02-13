'use client';

import { useState, FormEvent } from 'react';
import styles from './page.module.css';

export default function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('sending');

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    }

    return (
        <div className={styles.contactPage}>
            <div className={styles.contactContent}>
                <div className={styles.contactGrid}>
                    <div className={styles.contactInfo}>
                        <span className={styles.pageLabel}>Contact</span>
                        <h1 className={styles.pageTitle}>Let&apos;s work together</h1>
                        <p className={styles.pageSubtitle}>
                            Have a project in mind? I&apos;d love to hear about it. Let&apos;s discuss how I can help you build systems that scale.
                        </p>

                        <div className={styles.contactMethods}>
                            <a href="mailto:emmanuelndudi6@gmail.com" className={styles.contactMethod}>
                                <div className={styles.contactIcon}>📧</div>
                                <div>
                                    <p className={styles.contactLabel}>Email</p>
                                    <p className={styles.contactValue}>emmanuelndudi6@gmail.com</p>
                                </div>
                            </a>

                            <a
                                href="https://linkedin.com/in/emmanuelndudi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.contactMethod}
                            >
                                <div className={styles.contactIcon}>💼</div>
                                <div>
                                    <p className={styles.contactLabel}>LinkedIn</p>
                                    <p className={styles.contactValue}>linkedin.com/in/emmanuelndudi</p>
                                </div>
                            </a>

                            <a
                                href="https://github.com/D-elder"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.contactMethod}
                            >
                                <div className={styles.contactIcon}>🐙</div>
                                <div>
                                    <p className={styles.contactLabel}>GitHub</p>
                                    <p className={styles.contactValue}>github.com/D-elder</p>
                                </div>
                            </a>
                        </div>
                    </div>

                    <form className={styles.contactForm} onSubmit={handleSubmit}>
                        <h2 className={styles.formTitle}>Send a message</h2>

                        {/* Web3Forms access key */}
                        <input type="hidden" name="access_key" value="13101fd5-23e4-45e5-9bea-24c0e48fed85" />
                        <input type="hidden" name="from_name" value="Portfolio Contact Form" />
                        <input type="hidden" name="subject" value="New message from your portfolio" />

                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.formLabel} htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    className={styles.formInput}
                                    placeholder="Your name"
                                    required
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.formLabel} htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className={styles.formInput}
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                                <label className={styles.formLabel} htmlFor="subject">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="form_subject"
                                    className={styles.formInput}
                                    placeholder="What's this about?"
                                />
                            </div>

                            <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                                <label className={styles.formLabel} htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className={styles.formTextarea}
                                    placeholder="Tell me about your project..."
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={styles.formSubmit}
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>

                        {status === 'success' && (
                            <p className={styles.formSuccess}>
                                ✓ Message sent! I&apos;ll get back to you soon.
                            </p>
                        )}

                        {status === 'error' && (
                            <p className={styles.formError}>
                                Something went wrong. Please try emailing me directly.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}

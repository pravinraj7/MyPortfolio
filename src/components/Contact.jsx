import { useState } from 'react';

const Contact = () => {
    return (
        <section id="contact">
            <h2>Contact Me</h2>
            <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    Feel free to reach out for opportunities or collaborations!
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
                    <a href="mailto:pravinraj.tn2024aids@sece.ac.in" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem' }}>
                        <span>📧</span> pravinraj.tn2024aids@sece.ac.in
                    </a>
                    <a href="tel:9042244795" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem' }}>
                        <span>📞</span> 9042244795
                    </a>

                    <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
                        <a href="https://www.linkedin.com/in/pravin-raj-tn-6b7634332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                            <button>LinkedIn</button>
                        </a>
                        <a href="https://github.com/pravinraj7" target="_blank" rel="noopener noreferrer">
                            <button>GitHub</button>
                        </a>
                    </div>
                </div>
            </div>

            <footer style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <p>© 2026 Pravin Raj TN. All rights reserved.</p>
            </footer>
        </section>
    );
};

export default Contact;

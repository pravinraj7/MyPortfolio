const certifications = [
    "C Programming – SoloLearn (2024)",
    "Diploma in Information Technology – CCE (2024)",
    "Mastering Data Structures using C & C++ – Udemy (2025)",
    "Python for Data Science – Udemy (2025)",
    "Java Oracle Completion Badge – Oracle (2025)"
];

const achievements = [
    "Hackathons: Google Solution Challenge, Gen AI Hackathon (2025)",
    "LeetCode: 100+ problems solved, Global Rank ~1.2M",
    "Skillrack: 1000+ problems solved, 5+ certificates"
];

const Certifications = () => {
    return (
        <section id="certifications">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div className="glass-card">
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--secondary)', textAlign: 'center' }}>Certifications</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {certifications.map((cert, index) => (
                            <li key={index} style={{ marginBottom: '1rem', paddingLeft: '1.5rem', position: 'relative' }}>
                                <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>➤</span>
                                {cert}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="glass-card">
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)', textAlign: 'center' }}>Achievements</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {achievements.map((ach, index) => (
                            <li key={index} style={{ marginBottom: '1rem', paddingLeft: '1.5rem', position: 'relative' }}>
                                <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>★</span>
                                {ach}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Certifications;

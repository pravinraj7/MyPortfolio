const educationData = [
    {
        institution: "Sri Eshwar College of Engineering",
        degree: "B.Tech Artificial Intelligence & Data Science",
        year: "2024 – 2028",
        score: "CGPA: 7.94"
    },
    {
        institution: "Thiagarajar Model Higher Secondary School",
        degree: "HSC (Higher Secondary)",
        year: "2022 – 2024",
        score: "90.5%"
    },
    {
        institution: "Thiagarajar Model Higher Secondary School",
        degree: "SSLC (Secondary)",
        year: "2021 – 2022",
        score: "87.4%"
    }
];

const Education = () => {
    return (
        <section id="education">
            <h2>Education</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                {educationData.map((edu, index) => (
                    <div key={index} className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.3rem' }}>{edu.institution}</h3>
                            <p style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{edu.degree}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>{edu.year}</span>
                            <span style={{ display: 'inline-block', padding: '0.2rem 0.6rem', background: 'var(--bg-secondary)', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 'bold' }}>{edu.score}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;

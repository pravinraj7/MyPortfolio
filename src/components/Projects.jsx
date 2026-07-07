const projectsData = [
    {
        title: "AI-Based Image Caption Generator",
        year: "2025",
        description: "Developed an AI model to automatically generate captions for images using CNN and LSTM. Enabled web-based image upload and caption generation.",
        tech: ["Python", "TensorFlow", "OpenCV", "Flask"]
    },
    {
        title: "BlockVerse – Blockchain Certificate Verification",
        year: "2025",
        description: "Built a tamper-proof certificate verification platform using blockchain. Institutions upload certificates, hashes are stored via smart contracts, and QR codes are used for instant verification.",
        tech: ["Solidity", "Ethereum", "Smart Contracts", "Web3.js", "QR Code", "HTML/CSS/JS"]
    },
    {
        title: "GrantVision – AI Scholarship Recommendation",
        year: "2025",
        description: "Created an AI system that predicts student eligibility and recommends personalized scholarships using ML & DL models with a web interface.",
        tech: ["Python", "scikit-learn", "TensorFlow/Keras", "Pandas", "Flask", "Bootstrap"]
    }
];

const Projects = () => {
    return (
        <section id="projects">
            <h2>Projects</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {projectsData.map((project, index) => (
                    <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.4rem' }}>{project.title}</h3>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{project.year}</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.description}</p>
                        <div>
                            <h4 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Tech Stack:</h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {project.tech.map((tech, i) => (
                                    <span key={i} style={{
                                        fontSize: '0.8rem',
                                        padding: '0.3rem 0.8rem',
                                        background: 'var(--bg-secondary)',
                                        borderRadius: '4px',
                                        color: '#94a3b8'
                                    }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;

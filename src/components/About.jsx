import profilePhoto from '../assets/portfolioImage.jpeg';

const About = () => {
    return (
        <section id="about">
            <h2>About Me</h2>
            <div className="about-container">
                {/* Left side - Photo */}
                <div className="about-image">
                    <div className="about-image-wrapper">
                        <img src={profilePhoto} alt="Pravin Raj TN" />
                    </div>
                </div>

                {/* Right side - Content */}
                <div className="about-content">
                    <div className="glass-card">
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                            I am a <strong>B.Tech Artificial Intelligence and Data Science student (2024–2028)</strong> at Sri Eshwar College of Engineering with hands-on experience in AI, software development, and real-world projects.
                            <br /><br />
                            My passion lies in leveraging Artificial Intelligence and efficient coding practices to build impactful solutions. I am eager to contribute to innovative projects and grow as a software engineer.
                        </p>

                        <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                            <div>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Degree:</span>
                                <p style={{ color: 'var(--text-primary)' }}>B.Tech AI & DS</p>
                            </div>
                            <div>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Email:</span>
                                <p style={{ color: 'var(--text-primary)' }}>pravinraj.tn2024aids@sece.ac.in</p>
                            </div>
                            <div>
                                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Phone:</span>
                                <p style={{ color: 'var(--text-primary)' }}>9042244795</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .about-container {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr;
                    gap: 4rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    align-items: center;
                }

                .about-image {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .about-image-wrapper {
                    position: relative;
                    width: 100%;
                    max-width: 350px;
                    aspect-ratio: 1;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
                    border: 4px solid var(--glass);
                    transition: transform 0.3s ease;
                }

                .about-image-wrapper:hover {
                    transform: scale(1.05);
                }

                .about-image-wrapper::before {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border-radius: 20px;
                    padding: 4px;
                    background: linear-gradient(135deg, var(--primary), var(--secondary), var(--accent));
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    z-index: -1;
                }

                .about-image-wrapper img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }

                .about-content {
                    width: 100%;
                }

                @media (max-width: 968px) {
                    .about-container {
                        grid-template-columns: 1fr;
                        gap: 3rem;
                    }

                    .about-image-wrapper {
                        max-width: 300px;
                    }
                }

                @media (max-width: 640px) {
                    .about-image-wrapper {
                        max-width: 250px;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;

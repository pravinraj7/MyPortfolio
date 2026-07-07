import { useState, useEffect } from 'react';
import resumePDF from '../assets/Pravin raj RESUME (1).pdf';
import profilePhoto from '../assets/portfolioImage.jpeg';
import Hero3D from './Hero3D';

const Hero = () => {
    const [text1, setText1] = useState('');
    const [text2, setText2] = useState('');
    const [showElements, setShowElements] = useState({
        heading: false,
        subtitle: false,
        buttons: false
    });

    const fullText1 = "Hello, I'm Pravin Raj TN";
    const fullText2 = "AI & Data Science Student | Aspiring Software Engineer";

    useEffect(() => {
        let timeout;

        const animate = () => {
            let i = 0;
            let j = 0;

            // Reset texts and visibility
            setText1('');
            setText2('');
            setShowElements({ heading: false, subtitle: false, buttons: false });

            // Show heading first
            setTimeout(() => setShowElements(prev => ({ ...prev, heading: true })), 100);

            const typeLine1 = () => {
                if (i <= fullText1.length) {
                    setText1(fullText1.slice(0, i));
                    i++;
                    timeout = setTimeout(typeLine1, 50);
                } else {
                    // Show subtitle and start typing
                    setTimeout(() => setShowElements(prev => ({ ...prev, subtitle: true })), 200);
                    timeout = setTimeout(typeLine2, 300);
                }
            };

            const typeLine2 = () => {
                if (j <= fullText2.length) {
                    setText2(fullText2.slice(0, j));
                    j++;
                    timeout = setTimeout(typeLine2, 30);
                } else {
                    // Show buttons after typing completes
                    setTimeout(() => setShowElements(prev => ({ ...prev, buttons: true })), 200);
                    timeout = setTimeout(animate, 5000);
                }
            };

            typeLine1();
        };

        animate();

        return () => clearTimeout(timeout);
    }, []);

    const renderHeading = () => {
        const splitIndex = 11;
        if (text1.length <= splitIndex) {
            return text1;
        }
        return (
            <>
                {text1.slice(0, splitIndex)}
                <span className="text-gradient">{text1.slice(splitIndex)}</span>
            </>
        );
    };

    return (
        <section id="hero" className="hero-section" style={{ position: 'relative' }}>
            <Hero3D />
            <div className="hero-container">
                {/* Left side - Content */}
                <div className="hero-content">
                    <h1 className={`hero-heading ${showElements.heading ? 'fade-in-element' : ''}`}>
                        {renderHeading()}
                        <span style={{ animation: 'blink 1s infinite' }}>|</span>
                    </h1>
                    <p className={`hero-subtitle ${showElements.subtitle ? 'fade-in-element' : ''}`}>
                        {text2}
                    </p>
                    <div className={`hero-buttons ${showElements.buttons ? 'fade-in-element' : ''}`}>
                        <a href="#projects">
                            <button>View My Work</button>
                        </a>
                        <a href="#contact">
                            <button className="btn-outline">
                                Contact Me
                            </button>
                        </a>
                        <a href={resumePDF} download="Pravin_Raj_TN_Resume.pdf">
                            <button className="btn-secondary">
                                Download Resume
                            </button>
                        </a>
                    </div>
                </div>

                {/* Right side - Photo */}
                <div className="hero-image">
                    <div className="image-wrapper">
                        <img src={profilePhoto} alt="Pravin Raj TN" />
                    </div>
                </div>
            </div>

            <style>{`
                .hero-section {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 80px 2rem 4rem;
                }

                .hero-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 4rem;
                    max-width: 1200px;
                    width: 100%;
                    align-items: center;
                }

                .hero-content {
                    text-align: left;
                }

                .hero-heading {
                    font-size: clamp(2.5rem, 5vw, 4rem);
                    margin-bottom: 1.5rem;
                    min-height: 1.2em;
                    opacity: 0;
                    transform: translateY(20px);
                    transition: opacity 0.6s ease, transform 0.6s ease;
                }

                .hero-subtitle {
                    font-size: clamp(1.1rem, 2vw, 1.5rem);
                    color: var(--text-secondary);
                    margin-bottom: 2.5rem;
                    min-height: 1.5em;
                    opacity: 0;
                    transform: translateY(20px);
                    transition: opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s;
                }

                .hero-buttons {
                    display: flex;
                    gap: 1rem;
                    flex-wrap: wrap;
                    opacity: 0;
                    transform: translateY(20px);
                    transition: opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s;
                }

                .fade-in-element {
                    opacity: 1 !important;
                    transform: translateY(0) !important;
                }

                .btn-outline {
                    background: transparent !important;
                    border: 2px solid var(--primary) !important;
                    color: var(--primary) !important;
                }

                .btn-secondary {
                    background: var(--secondary) !important;
                    color: white !important;
                }

                .hero-image {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .image-wrapper {
                    position: relative;
                    width: 100%;
                    max-width: 450px;
                    aspect-ratio: 1;
                    border-radius: 50%;
                    overflow: hidden;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
                    border: 4px solid var(--glass);
                    animation: float 3s ease-in-out infinite;
                }

                .image-wrapper::before {
                    content: '';
                    position: absolute;
                    inset: -4px;
                    border-radius: 50%;
                    padding: 4px;
                    background: linear-gradient(135deg, var(--primary), var(--secondary), var(--accent));
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    z-index: -1;
                }

                .image-wrapper img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-20px);
                    }
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }

                @media (max-width: 968px) {
                    .hero-container {
                        grid-template-columns: 1fr;
                        gap: 3rem;
                    }

                    .hero-content {
                        text-align: center;
                        order: 2;
                    }

                    .hero-image {
                        order: 1;
                    }

                    .hero-buttons {
                        justify-content: center;
                    }

                    .image-wrapper {
                        max-width: 350px;
                    }
                }

                @media (max-width: 640px) {
                    .hero-buttons {
                        flex-direction: column;
                        width: 100%;
                    }

                    .hero-buttons a {
                        width: 100%;
                    }

                    .hero-buttons button {
                        width: 100%;
                    }

                    .image-wrapper {
                        max-width: 280px;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;

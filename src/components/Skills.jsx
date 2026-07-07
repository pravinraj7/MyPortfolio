import { motion } from 'framer-motion';

const skillsData = [
    { category: "Languages", items: ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript"] },
    { category: "Core", items: ["Data Structures & Algorithms", "OOPS"] },
    { category: "Backend & Database", items: ["MongoDB", "MySQL", "PostgreSQL"] },
    { category: "Data Science", items: ["Pandas", "NumPy", "Matplotlib"] },
    { category: "Visualization", items: ["Power BI", "Tableau"] },
    { category: "Tools", items: ["VS Code", "GitHub", "Jupyter", "Canva", "Excel", "PowerPoint", "Spring Tool Suite"] }
];

const Skills = () => {
    return (
        <section id="skills">
            <h2>Skills</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {skillsData.map((skillGroup, index) => (
                    <motion.div 
                        key={index} 
                        className="glass-card"
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)', fontSize: '1.2rem' }}>{skillGroup.category}</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                            {skillGroup.items.map((item, i) => (
                                <motion.span 
                                    key={i} 
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.05)',
                                        padding: '0.5rem 1rem',
                                        borderRadius: '20px',
                                        fontSize: '0.9rem',
                                        color: 'var(--text-primary)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        display: 'inline-block',
                                        cursor: 'none'
                                    }}
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(2, 132, 199, 0.1)', borderColor: 'var(--primary)', color: 'var(--primary)' }}
                                >
                                    {item}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;

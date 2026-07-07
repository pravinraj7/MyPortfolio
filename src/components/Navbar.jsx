import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav 
            className="glass-card"
            initial={{ y: -100, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
            style={{
                position: 'fixed',
                top: '1rem',
                left: '50%',
                zIndex: 100,
                padding: '0.8rem 2rem',
                width: '90%',
                maxWidth: '1200px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}
        >
            <motion.h3 
                className="text-gradient" 
                style={{ margin: 0, fontSize: '1.5rem' }}
                whileHover={{ scale: 1.05 }}
            >
                Pravin Raj TN
            </motion.h3>

            <div style={{ display: 'flex', gap: '2rem' }} className="nav-links">
                {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
                    <motion.a 
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        style={{ color: 'var(--text-primary)', fontWeight: 500, position: 'relative' }}
                        whileHover={{ scale: 1.1, color: 'var(--primary)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {item}
                    </motion.a>
                ))}
            </div>
            
            <style>{`
                @media (max-width: 768px) {
                    .nav-links {
                        display: none !important;
                    }
                }
            `}</style>
        </motion.nav>
    );
};

export default Navbar;

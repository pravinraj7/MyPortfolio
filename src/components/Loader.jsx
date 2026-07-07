import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Loader = ({ onLoadingComplete }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate minimum loading time for the animation
        const timer = setTimeout(() => {
            setIsLoading(false);
            setTimeout(onLoadingComplete, 800); // Wait for fade out animation
        }, 2000);

        return () => clearTimeout(timer);
    }, [onLoadingComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isLoading ? 1 : 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--bg-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                pointerEvents: isLoading ? 'all' : 'none'
            }}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                    width: '60px',
                    height: '60px',
                    border: '4px solid var(--bg-secondary)',
                    borderTop: '4px solid var(--primary)',
                    borderRadius: '50%',
                }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
            />
            <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ marginTop: '2rem', fontSize: '1.2rem', color: 'var(--text-primary)' }}
                className="text-gradient"
            >
                Loading Experience...
            </motion.h2>
        </motion.div>
    );
};

export default Loader;

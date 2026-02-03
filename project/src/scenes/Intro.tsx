import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Intro.css';

interface IntroProps {
    onEnter: () => void;
}

const Intro: React.FC<IntroProps> = ({ onEnter }) => {
    const [isExiting, setIsExiting] = useState(false);

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(onEnter, 1500); // Wait for exit animation
        }, 3500); // 3.5s of display + 1.5s exit = 5s total intro time
        return () => clearTimeout(timer);
    }, [onEnter]);

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    className="intro-portal"
                    exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
                >
                    <div className="intro-content">
                        <motion.div
                            className="logo-container"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1.1 }}
                            transition={{ duration: 2, ease: "easeOut" }}
                        >
                            <img src="/images/logo.png" alt="The Family Salon & Spa" className="intro-logo" />
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 0.7, y: 0 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="intro-subtitle"
                        >
                            A Sanctuary for the Soul
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Intro;

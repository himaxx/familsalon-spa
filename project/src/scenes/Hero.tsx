import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Clock, Users } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const yBg = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "10%" : "20%"]);
    const opacityOverlay = useTransform(scrollYProgress, [0, 0.5], [0.4, 0.8]);
    const opacityContent = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    return (
        <section className="hero-section" ref={containerRef}>
            {/* Primary Background - Wide Shot */}
            <motion.div className="hero-background-wrapper" style={{ y: yBg }}>
                <img
                    src="/images/hero/hero-bg-1.png"
                    alt="Luxury Spa Interior"
                    className="hero-bg-image"
                />
                {/* Texture Overlays */}
                <div className="hero-vignette" />
                <div className="hero-grain" />
            </motion.div>

            <motion.div
                className="hero-overlay"
                style={{ opacity: opacityOverlay }}
            />

            {/* Main Content */}
            <motion.div
                className="hero-content"
                style={{ opacity: opacityContent }}
            >
                <div className="hero-container">
                    {/* Trust Badges */}
                    <motion.div
                        className="hero-badges"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <div className="badge">
                            <Clock size={14} />
                            <span>24/7 Service</span>
                        </div>
                        <div className="badge">
                            <Star size={14} />
                            <span>4.9★ Rating</span>
                        </div>
                        <div className="badge">
                            <Users size={14} />
                            <span>Unisex</span>
                        </div>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.div
                        className="hero-headline"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    >
                        <h1>
                            Luxury Wellness.<br />
                            <span className="gradient-text">Anytime.</span>
                        </h1>
                        <p className="hero-subtitle">
                            Experience world-class spa treatments in a sanctuary designed for your peace using premium organic products.
                        </p>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <button className="btn-primary">
                            Book Appointment
                        </button>
                        <button className="btn-secondary">
                            Explore Services
                        </button>
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <div className="mouse-icon">
                    <div className="wheel"></div>
                </div>
                <span>Scroll to explore</span>
            </motion.div>
        </section>
    );
};

export default Hero;

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Atmosphere.css';

const Atmosphere: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const blur = useTransform(scrollYProgress, [0, 0.5], ["10px", "0px"]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section className="atmosphere-section" ref={ref}>
            <motion.div
                className="atmosphere-bg"
                style={{
                    filter: `blur(${blur})`,
                    scale,
                    opacity,
                    backgroundImage: `url(/images/hero/hero-bg-2.png)`
                }}
            />
            <div className="atmosphere-content">
                <motion.div
                    className="atmosphere-text"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <h2>Escape the Chaos</h2>
                    <p>Step into a world where time slows down.</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Atmosphere;

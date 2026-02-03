import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navigation.css';

const Navigation: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();

    // Transform values based on scroll position (0 to 100px)
    const headerHeight = useTransform(scrollY, [0, 100], ["clamp(140px, 22vw, 200px)", "clamp(80px, 12vw, 100px)"]);
    const logoScale = useTransform(scrollY, [0, 100], [1, 0.8]);
    const logoLeft = useTransform(scrollY, [0, 100], ["50%", "2rem"]);
    const logoX = useTransform(scrollY, [0, 100], ["-50%", "0%"]);
    const logoOrigin = useTransform(scrollY, [0, 100], ["center center", "left center"]);

    const headerBg = useTransform(
        scrollY,
        [0, 100],
        ["rgba(10, 10, 10, 0.4)", "rgba(10, 10, 10, 0.98)"]
    );
    const headerBlur = useTransform(scrollY, [0, 100], ["blur(10px)", "blur(30px)"]);
    const headerBorder = useTransform(scrollY, [0, 100], ["rgba(255,255,255,0)", "rgba(255,255,255,0.15)"]);

    const toggleOpen = () => setIsOpen(!isOpen);
    const menuItems = ['Home', 'Treatments', 'Packages', 'Reviews', 'Location'];

    return (
        <>
            <motion.header
                className="nav-header"
                style={{
                    height: headerHeight,
                    backgroundColor: headerBg,
                    backdropFilter: headerBlur,
                    WebkitBackdropFilter: headerBlur,
                    borderBottomColor: headerBorder
                }}
                initial={{ y: -250 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            >
                <div className="nav-container">
                    <motion.img
                        src="/images/logo.png"
                        alt="Logo"
                        className="nav-center-logo"
                        style={{
                            scale: logoScale,
                            left: logoLeft,
                            x: logoX,
                            y: "-50%",
                            transformOrigin: logoOrigin
                        }}
                    />

                    <motion.button
                        className="nav-orb"
                        onClick={toggleOpen}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X size={24} color="#0A0A0A" /> : <Menu size={24} color="#0A0A0A" />}
                    </motion.button>
                </div>
            </motion.header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="nav-overlay"
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                        <nav className="nav-menu">
                            {menuItems.map((item, index) => (
                                <motion.a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="nav-link"
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item}
                                </motion.a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;

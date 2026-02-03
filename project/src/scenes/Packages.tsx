import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Clock } from 'lucide-react';
import type { Package } from '../types';
import './Packages.css';

const packagesData: Package[] = [
    {
        id: 'p1',
        title: 'The Royal Awakening',
        inclusions: ['Welcome Drink', 'Foot Ritual', 'Full Body Massage', 'Gold Facial', 'Steam & Sauna'],
        duration: '3.5 Hours',
        price: '5,500',
        originalPrice: '7,500',
        image: '/images/campus/camp2.avif',
        highlight: 'Most Popular'
    },
    {
        id: 'p2',
        title: 'Couples Nirvana',
        inclusions: ['Private Suite', 'Jacuzzi Session', 'Aromatherapy Massage', 'Wine & Chocolates'],
        duration: '4 Hours',
        price: '10,999',
        originalPrice: '15,000',
        image: '/images/campus/camp9.jpg',
        highlight: 'Romance Special'
    },
    {
        id: 'p3',
        title: 'Bridal Glow Journey',
        inclusions: ['Body Polishing', 'De-Tan Treatment', 'Hair Spa', 'Diamond Facial', 'Manicure & Pedicure'],
        duration: '5 Hours',
        price: '12,500',
        originalPrice: '18,000',
        image: '/images/poster/3.jpg',
        highlight: 'For Her'
    }
];

const Packages: React.FC = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);
    const opacityTitle = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <section ref={targetRef} className="packages-section">
            <div className="packages-sticky-container">
                <motion.div
                    className="packages-title-overlay"
                    style={!isMobile ? { opacity: opacityTitle } : {}}
                >
                    <h2>Exclusive Journeys</h2>
                    <p>Curated wellness experiences for complete rejuvenation.</p>
                </motion.div>

                <motion.div
                    style={!isMobile ? { x } : {}}
                    className="packages-horizontal-scroll"
                >
                    {packagesData.map((pkg) => (
                        <PackagePanel key={pkg.id} pkg={pkg} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const PackagePanel: React.FC<{ pkg: Package }> = ({ pkg }) => {
    return (
        <div className="package-panel">
            <div className="package-image-container">
                <img src={pkg.image} alt={pkg.title} />
                <div className="package-overlay" />
                {pkg.highlight && <span className="package-badge">{pkg.highlight}</span>}
            </div>

            <div className="package-content">
                <h3>{pkg.title}</h3>
                <div className="package-meta">
                    <span><Clock size={16} /> {pkg.duration}</span>
                </div>

                <ul className="package-inclusions">
                    {pkg.inclusions.map((item, i) => (
                        <li key={i}><Check size={14} color="#E7C77A" /> {item}</li>
                    ))}
                </ul>

                <div className="package-price-row">
                    <div className="price-info">
                        {pkg.originalPrice && <span className="price-original">₹{pkg.originalPrice}</span>}
                        <span className="price-current">₹{pkg.price}</span>
                    </div>
                    <button className="btn-book-package">
                        Book Experience
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Packages;

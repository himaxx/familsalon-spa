import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import TreatmentDetailModal from '../components/TreatmentDetailModal';
import type { Service } from '../types';
import './Treatments.css';

// Extended service data with detailed information
const servicesData: Service[] = [
    {
        id: '1',
        title: 'Signature Gold Facial',
        description: 'A luxurious anti-aging treatment using 24K gold leaf to rejuvenate skin.',
        duration: '60 mins',
        price: '3500',
        category: 'facial',
        image: '/images/campus/camp4.jpg',
        whatsappLink: 'https://wa.me/919876543210'
    },
    {
        id: '2',
        title: 'Aromatherapy Massage',
        description: 'Relax your senses with essential oils tailored to your mood.',
        duration: '90 mins',
        price: '4000',
        category: 'massage',
        image: '/images/poster/5.jpg',
        whatsappLink: 'https://wa.me/919876543210'
    },
    {
        id: '3',
        title: 'Royal Couple Spa',
        description: 'A private sanctuary for two involving scrub, wrap, and massage.',
        duration: '120 mins',
        price: '8000',
        category: 'body',
        image: '/images/campus/camp9.jpg',
        whatsappLink: 'https://wa.me/919876543210'
    },
    {
        id: '4',
        title: 'Deep Tissue Relief',
        description: 'Intense muscle work to release chronic tension and pain.',
        duration: '60 mins',
        price: '3000',
        category: 'massage',
        image: '/images/poster/2.jpg',
        whatsappLink: 'https://wa.me/919876543210'
    }
];

const categoryIcons = {
    all: '✨',
    massage: '💆',
    facial: '✨',
    body: '🌿'
};

const Treatments: React.FC = () => {
    const [filter, setFilter] = useState<string>('all');
    const [selectedService, setSelectedService] = useState<Service | null>(null);

    const filteredServices = filter === 'all'
        ? servicesData
        : servicesData.filter(s => s.category === filter);

    return (
        <section className="treatments-section">
            {/* Ambient Background Effects */}
            <div className="treatments-ambient">
                <div className="ambient-orb orb-1"></div>
                <div className="ambient-orb orb-2"></div>
                <div className="ambient-orb orb-3"></div>
            </div>

            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <motion.div
                        className="header-accent"
                        initial={{ width: 0 }}
                        whileInView={{ width: '60px' }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    />
                    <h2 className="section-title">
                        <span className="title-main">Curated Treatments</span>
                        <span className="title-subtitle">Discover Your Perfect Wellness Journey</span>
                    </h2>

                    {/* Enhanced Filter Pills */}
                    <div className="filters">
                        {(['all', 'massage', 'facial', 'body'] as const).map((cat, idx) => (
                            <motion.button
                                key={cat}
                                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                                onClick={() => setFilter(cat)}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="filter-icon">{categoryIcons[cat]}</span>
                                <span className="filter-text">{cat}</span>
                                {filter === cat && (
                                    <motion.div
                                        className="filter-active-indicator"
                                        layoutId="activeFilter"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Infinite Scroll Marquee */}
                <div className="treatments-marquee-wrapper">
                    <div className="treatments-marquee-gradient left" />
                    <div className="treatments-marquee-gradient right" />

                    <div className="treatments-marquee-track">
                        {/* Triplicate array for smooth infinite loop */}
                        {[...filteredServices, ...filteredServices, ...filteredServices].map((service, index) => (
                            <div key={`${service.id}-${index}`} className="marquee-item">
                                <ServiceCard
                                    service={service}
                                    index={index} // Pass index for delay if needed, though mostly relevant for grid
                                    onViewDetails={() => setSelectedService(service)}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Treatment Count Indicator */}
                <motion.div
                    className="treatments-count"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <span className="count-number">{filteredServices.length}</span>
                    <span className="count-label">Premium {filter === 'all' ? 'Treatments' : `${filter} Services`}</span>
                </motion.div>
            </div>

            {/* Immersive Detail Modal */}
            <AnimatePresence>
                {selectedService && (
                    <TreatmentDetailModal
                        service={selectedService}
                        onClose={() => setSelectedService(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Treatments;

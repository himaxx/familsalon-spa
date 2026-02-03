import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Clock, IndianRupee, Sparkles, Heart, Award, Users } from 'lucide-react';
import type { Service } from '../types';
import './TreatmentDetailModal.css';

interface TreatmentDetailModalProps {
    service: Service;
    onClose: () => void;
}

// Extended treatment details (in a real app, this would come from the backend)
const getTreatmentDetails = (service: Service) => ({
    benefits: [
        'Deeply relaxing and rejuvenating',
        'Improves circulation and skin tone',
        'Reduces stress and tension',
        'Enhances overall well-being'
    ],
    process: [
        'Consultation and skin analysis',
        'Gentle cleansing and preparation',
        'Application of premium products',
        'Relaxing massage techniques',
        'Final treatment and aftercare'
    ],
    idealFor: [
        'Stress relief seekers',
        'Self-care enthusiasts',
        'Special occasion preparation',
        'Regular wellness maintenance'
    ],
    includes: [
        'Premium organic products',
        'Expert therapist consultation',
        'Complimentary refreshments',
        'Relaxation lounge access'
    ]
});

const TreatmentDetailModal: React.FC<TreatmentDetailModalProps> = ({ service, onClose }) => {
    const details = getTreatmentDetails(service);

    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    return (
        <motion.div
            className="treatment-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
        >
            {/* Ambient Background */}
            <div className="modal-ambient">
                <div className="modal-orb modal-orb-1"></div>
                <div className="modal-orb modal-orb-2"></div>
            </div>

            <motion.div
                className="treatment-modal-content"
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    duration: 0.5
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <motion.button
                    className="modal-close"
                    onClick={onClose}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <X size={24} />
                </motion.button>

                {/* Hero Image Section with Parallax */}
                <div className="modal-hero">
                    <motion.div
                        className="modal-hero-image"
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <img src={service.image} alt={service.title} />
                        <div className="modal-hero-overlay"></div>
                    </motion.div>

                    <div className="modal-hero-content">
                        <motion.div
                            className="modal-category-badge"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Sparkles size={16} />
                            <span>{service.category}</span>
                        </motion.div>

                        <motion.h2
                            className="modal-title"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            {service.title}
                        </motion.h2>

                        <motion.p
                            className="modal-description"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            {service.description}
                        </motion.p>

                        <motion.div
                            className="modal-meta"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="modal-meta-item">
                                <Clock size={20} />
                                <span>{service.duration}</span>
                            </div>
                            <div className="modal-meta-divider"></div>
                            <div className="modal-meta-item modal-price">
                                <IndianRupee size={20} />
                                <span>{service.price}</span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Scrollable Content */}
                <div className="modal-body">
                    {/* Benefits Section */}
                    <motion.div
                        className="detail-section"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <div className="section-icon">
                            <Heart size={24} />
                        </div>
                        <h3 className="section-title">Key Benefits</h3>
                        <ul className="detail-list">
                            {details.benefits.map((benefit, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.7 + idx * 0.1 }}
                                >
                                    <span className="list-bullet">✦</span>
                                    {benefit}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Process Section */}
                    <motion.div
                        className="detail-section"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <div className="section-icon">
                            <Award size={24} />
                        </div>
                        <h3 className="section-title">Treatment Process</h3>
                        <div className="process-steps">
                            {details.process.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    className="process-step"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.9 + idx * 0.1 }}
                                >
                                    <div className="step-number">{idx + 1}</div>
                                    <div className="step-text">{step}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Ideal For Section */}
                    <motion.div
                        className="detail-section"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.0 }}
                    >
                        <div className="section-icon">
                            <Users size={24} />
                        </div>
                        <h3 className="section-title">Ideal For</h3>
                        <div className="ideal-tags">
                            {details.idealFor.map((tag, idx) => (
                                <motion.span
                                    key={idx}
                                    className="ideal-tag"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.1 + idx * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    {tag}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Includes Section */}
                    <motion.div
                        className="detail-section includes-section"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                    >
                        <div className="section-icon">
                            <Sparkles size={24} />
                        </div>
                        <h3 className="section-title">What's Included</h3>
                        <ul className="detail-list">
                            {details.includes.map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.3 + idx * 0.1 }}
                                >
                                    <span className="list-bullet">✦</span>
                                    {item}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Sticky Footer CTA */}
                <motion.div
                    className="modal-footer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                >
                    <div className="footer-price">
                        <span className="price-label">Starting from</span>
                        <span className="price-value">
                            <IndianRupee size={20} />
                            {service.price}
                        </span>
                    </div>
                    <motion.a
                        href={service.whatsappLink}
                        className="modal-cta"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>Book Your Experience</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </motion.a>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default TreatmentDetailModal;

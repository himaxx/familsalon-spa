import React from 'react';
import { motion } from 'framer-motion';
import { Clock, IndianRupee, Eye } from 'lucide-react';
import type { Service } from '../types';
import './ServiceCard.css';

interface ServiceCardProps {
    service: Service;
    index: number;
    onViewDetails?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index, onViewDetails }) => {
    return (
        <motion.div
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
        >
            <div className="card-image-wrapper">
                <img src={service.image} alt={service.title} className="card-image" />
                <div className="card-overlay"></div>

                {/* Quick View Button on Image */}
                {onViewDetails && (
                    <motion.button
                        className="card-quick-view"
                        onClick={onViewDetails}
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1, scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Eye size={20} />
                        <span>View Details</span>
                    </motion.button>
                )}
            </div>

            <div className="card-content">
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.description}</p>

                <div className="card-meta">
                    <span className="meta-item"><Clock size={14} /> {service.duration}</span>
                    <span className="meta-item"><IndianRupee size={14} /> {service.price}</span>
                </div>

                <div className="card-actions">
                    {onViewDetails && (
                        <motion.button
                            className="card-details-btn"
                            onClick={onViewDetails}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Eye size={16} />
                            <span>Learn More</span>
                        </motion.button>
                    )}

                    <motion.a
                        href={service.whatsappLink}
                        className="card-cta"
                        whileHover={{ scale: 1.05, backgroundColor: "var(--color-gold-start)", color: "var(--color-obsidian)" }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Book Now
                    </motion.a>
                </div>
            </div>

            <div className="card-glow"></div>
        </motion.div>
    );
};

export default ServiceCard;

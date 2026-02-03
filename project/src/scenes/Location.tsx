import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import './Location.css';

const Location: React.FC = () => {
    return (
        <section className="location-section">
            <div className="container location-container">
                <motion.div
                    className="location-info"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-gradient-gold">Visit Our Sanctuary</h2>
                    <p className="location-desc">
                        Nestled in the heart of the city, yet worlds away from usage.
                        Private parking available for all guests.
                    </p>

                    <div className="contact-grid">
                        <ContactItem icon={<MapPin />} title="Address" text="123 Luxury Lane, Wellness District, Indore" />
                        <ContactItem icon={<Phone />} title="Phone" text="+91 98765 43210" />
                        <ContactItem icon={<Clock />} title="Hours" text="Open 24/7" />
                        <ContactItem icon={<Mail />} title="Email" text="concierge@thefamilyspa.com" />
                    </div>

                    <motion.button
                        className="btn-directions"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Get Directions
                    </motion.button>
                </motion.div>

                <motion.div
                    className="map-card"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Placeholder for Map - In production use Google Maps Embed or Mapbox */}
                    <div className="map-placeholder">
                        <div className="map-pin-pulse">
                            <MapPin size={40} color="#E7C77A" fill="#E7C77A" />
                        </div>
                        <div className="map-overlay-text">Interactive Map Loading...</div>
                    </div>
                    <img src="/images/campus/camp1.avif" alt="Map Location" className="map-bg-image" />
                </motion.div>
            </div>

            <footer className="footer-simple">
                <img src="/images/logo.png" alt="The Family Salon & Spa" style={{ width: '80px', marginBottom: '1rem', opacity: 0.7 }} />
                <p>&copy; {new Date().getFullYear()} The Family Salon & Spa. All rights reserved.</p>
            </footer>
        </section>
    );
};

const ContactItem: React.FC<{ icon: React.ReactNode, title: string, text: string }> = ({ icon, title, text }) => (
    <div className="contact-item">
        <div className="contact-icon">{icon}</div>
        <div>
            <h4>{title}</h4>
            <p>{text}</p>
        </div>
    </div>
);

export default Location;

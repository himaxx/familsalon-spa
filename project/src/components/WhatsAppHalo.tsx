import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import './WhatsAppHalo.css';

interface WhatsAppHaloProps {
    phoneNumber?: string;
    message?: string;
}

const WhatsAppHalo: React.FC<WhatsAppHaloProps> = ({
    phoneNumber = "919876543210",
    message = "Hello, I would like to book a session at The Family Salon & Spa."
}) => {
    const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-halo"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className="halo-rings"></div>
            <div className="halo-icon">
                <MessageCircle size={32} color="white" fill="white" />
            </div>
            <span className="halo-tooltip">Instant Response</span>
        </motion.a>
    );
};

export default WhatsAppHalo;

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Quote, Award, ShieldCheck, Sparkles } from 'lucide-react';
import type { Testimonial } from '../types';
import './Reviews.css';

const testimonials: Testimonial[] = [
    {
        id: 't1',
        name: 'Priya Sharma',
        rating: 5,
        quote: "The most serene experience I've had in years. The 'Signature Gold Facial' left my skin glowing for days. Truly a sanctuary.",
        role: 'Regular Guest'
    },
    {
        id: 't2',
        name: 'Rahul & Anjali',
        rating: 5,
        quote: "We booked the couples suite for our anniversary. The attention to detail, from the rose petals to the private jacuzzi, was unmatched.",
        role: 'Couples Package'
    },
    {
        id: 't3',
        name: 'Dr. Sameer Mehta',
        rating: 5,
        quote: "As a medical professional, hygiene is my top priority. The Family Salon & Spa exceeds all standards. Highly recommended.",
        role: 'Dermatologist'
    }
];

const Reviews: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yParallax = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

    return (
        <section className="reviews-section" ref={containerRef}>
            <div className="reviews-bg">
                <div className="stars-overlay"></div>
            </div>

            <div className="container reviews-content">
                <motion.div
                    className="trust-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-gradient-gold">Stories of Serenity</h2>
                    <div className="trust-badges">
                        <Badge icon={<ShieldCheck size={20} />} text="100% Hygienic" />
                        <Badge icon={<Award size={20} />} text="Certified Experts" />
                        <Badge icon={<Sparkles size={20} />} text="Premium Products" />
                    </div>
                </motion.div>

                <motion.div
                    style={!isMobile ? { y: yParallax } : {}}
                    className="testimonials-grid"
                >
                    {testimonials.map((t, i) => (
                        <TestimonialCard key={t.id} testimonial={t} index={i} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const Badge: React.FC<{ icon: React.ReactNode, text: string }> = ({ icon, text }) => (
    <div className="trust-badge-lg">
        {icon} <span>{text}</span>
    </div>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial, index: number }> = ({ testimonial, index }) => {
    return (
        <motion.div
            className="testimonial-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            whileHover={{ y: -10, borderColor: 'var(--color-gold-start)' }}
        >
            <div className="quote-icon">
                <Quote size={40} color="var(--color-gold-start)" style={{ opacity: 0.3 }} />
            </div>
            <p className="testimonial-quote">"{testimonial.quote}"</p>

            <div className="testimonial-author">
                <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                </div>
                <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="#E7C77A" color="#E7C77A" />
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default Reviews;

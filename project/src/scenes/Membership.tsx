import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import './Membership.css';

interface PricingTier {
    id: string;
    name: string;
    price: string;
    features: string[];
    recommended?: boolean;
}

const tiers: PricingTier[] = [
    {
        id: 'silver',
        name: 'Silver Glow',
        price: '999',
        features: ['Access to Spa Lounge', 'Welcome Drink', '15% Off all Services', 'Priority Booking']
    },
    {
        id: 'gold',
        name: 'Gold Elite',
        price: '2,499',
        features: ['All Silver Benefits', 'Complimentary Foot Massage', '25% Off all Services', 'Dedicated Therapist'],
        recommended: true
    },
    {
        id: 'platinum',
        name: 'Platinum Royal',
        price: '4,999',
        features: ['All Gold Benefits', 'Unlimited Steam & Sauna', '40% Off all Services', 'Private Couple Suite Access']
    }
];

const Membership: React.FC = () => {
    return (
        <section className="membership-section">
            <div className="container">
                <motion.div
                    className="membership-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-gradient-gold">Unlock Privileges</h2>
                    <p>Join the circle of wellness with our exclusive memberships.</p>
                </motion.div>

                <div className="pricing-grid">
                    {tiers.map((tier, index) => (
                        <PricingCard key={tier.id} tier={tier} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const PricingCard: React.FC<{ tier: PricingTier, index: number }> = ({ tier, index }) => {
    return (
        <motion.div
            className={`pricing-card ${tier.recommended ? 'recommended' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
        >
            {tier.recommended && <div className="badge-recommended">Most Popular</div>}

            <h3 className="tier-name">{tier.name}</h3>
            <div className="tier-price">
                <span className="currency">₹</span>
                <span className="amount">{tier.price}</span>
                <span className="period">/ month</span>
            </div>

            <ul className="tier-features">
                {tier.features.map((feature, i) => (
                    <li key={i}>
                        <Check size={16} className="feature-icon" />
                        {feature}
                    </li>
                ))}
            </ul>

            <button className="btn-join">
                Join Now <ArrowRight size={16} />
            </button>
        </motion.div>
    )
}

export default Membership;

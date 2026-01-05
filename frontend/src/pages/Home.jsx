import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const services = [
    { id: 'gender', title: 'Gender Classification', desc: 'Advanced Vision Transformer model to classify gender from images with high precision.', icon: '👤', path: '/gender' },
    { id: 'textgen', title: 'Text Generation', desc: 'Harness the power of GPT-2 to generate creative and coherent text from your prompts.', icon: '✍️', path: '/textgen' },
    { id: 'translate', title: 'Translate to Urdu', desc: 'Accurate English to Urdu translation using neural machine translation models.', icon: '🌐', path: '/translate' },
    { id: 'sentiment', title: 'Sentiment Analysis', desc: 'Analyze emotions in text and voice. Supports positive, negative, and neutral detection.', icon: '🎭', path: '/sentiment' },
    { id: 'qa', title: 'Question Answering', desc: 'Extract precise answers from any context using the DistilBERT SQuAD model.', icon: '🧠', path: '/qa' },
];

const Home = () => {
    return (
        <div className="container services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
            {services.map((service, index) => (
                <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Link to={service.path} className="glass-card" style={{ display: 'flex', gap: '20px', height: '100%', textDecoration: 'none', color: 'inherit' }}>
                        <div className="card-icon" style={{ fontSize: '2.5rem', background: 'rgba(255, 255, 255, 0.03)', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px', flexShrink: 0 }}>
                            {service.icon}
                        </div>
                        <div className="card-content">
                            <h3 style={{ fontSize: '1.5rem', margin: '0 0 12px 0', fontWeight: 600 }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-dim)', fontSize: '1rem', lineHeight: '1.6', margin: '0 0 25px 0' }}>{service.desc}</p>
                            <span className="card-action" style={{ fontWeight: 600, color: 'var(--accent)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Launch Service →
                            </span>
                        </div>
                    </Link>
                </motion.div>
            ))}
        </div>
    );
};

export default Home;

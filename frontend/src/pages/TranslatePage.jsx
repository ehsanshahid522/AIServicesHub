import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { translateText } from '../services/api';
import { Link } from 'react-router-dom';

const TranslatePage = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await translateText(text);
            setResult(data);
        } catch (err) {
            setResult({ error: 'Translation failed' });
        }
        setLoading(false);
    };

    return (
        <div className="container" style={{ maxWidth: '650px' }}>
            <Link to="/" style={{ color: 'var(--text-dim)', display: 'block', marginBottom: '20px' }}>← Back to Dashboard</Link>

            <div className="glass-card">
                <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🌐</div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Translate to Urdu</h2>
                    <p style={{ color: 'var(--text-dim)', fontWeight: 300 }}>Accurate English to Urdu neural machine translation.</p>
                </header>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-main)', fontSize: '0.9rem' }}>English Text</label>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Enter English text to translate..."
                            style={{ width: '100%', height: '100px', padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', borderRadius: '15px', color: 'white', fontSize: '1rem', resize: 'none' }}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="button-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Translating...' : '✨ Translate'}
                    </button>
                </form>

                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '40px', padding: '25px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', borderLeft: '4px solid #38bdf8', textAlign: 'right' }}
                    >
                        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', color: '#38bdf8', textAlign: 'left' }}>Urdu Translation:</h3>
                        <p style={{ fontSize: '1.5rem', fontWeight: 500, margin: 0, fontFamily: 'serif' }}>{result.error || result.result}</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default TranslatePage;

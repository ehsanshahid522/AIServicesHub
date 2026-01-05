import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { generateText } from '../services/api';
import { Link } from 'react-router-dom';

const TextGenPage = () => {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await generateText(text);
            setResult(data);
        } catch (err) {
            setResult({ error: 'Failed to generate text' });
        }
        setLoading(false);
    };

    return (
        <div className="container" style={{ maxWidth: '650px' }}>
            <Link to="/" style={{ color: 'var(--text-dim)', display: 'block', marginBottom: '20px' }}>← Back to Dashboard</Link>

            <div className="glass-card">
                <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>✍️</div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Text Generation</h2>
                    <p style={{ color: 'var(--text-dim)', fontWeight: 300 }}>Harness GPT-2 to complete your thoughts creatively.</p>
                </header>

                <form onSubmit={handleSubmit}>
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Starting typing a story or a prompt..."
                        style={{ width: '100%', height: '120px', padding: '20px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', borderRadius: '20px', color: 'white', fontSize: '1rem', resize: 'none', marginBottom: '20px' }}
                        required
                    ></textarea>
                    <button type="submit" className="button-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Generating...' : '✨ Generate Text'}
                    </button>
                </form>

                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '40px', padding: '25px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', borderLeft: '4px solid #38bdf8' }}
                    >
                        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', color: '#38bdf8' }}>Resulting Text:</h3>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-wrap' }}>{result.error || result.result}</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default TextGenPage;

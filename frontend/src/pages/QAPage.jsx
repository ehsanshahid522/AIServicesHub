import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { askQuestion } from '../services/api';
import { Link } from 'react-router-dom';

const QAPage = () => {
    const [context, setContext] = useState('');
    const [question, setQuestion] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await askQuestion(context, question);
            setResult(data);
        } catch (err) {
            setResult({ error: 'Failed to get answer' });
        }
        setLoading(false);
    };

    return (
        <div className="container" style={{ maxWidth: '650px' }}>
            <Link to="/" style={{ color: 'var(--text-dim)', display: 'block', marginBottom: '20px' }}>← Back to Dashboard</Link>

            <div className="glass-card">
                <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🧠</div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Question Answering</h2>
                    <p style={{ color: 'var(--text-dim)', fontWeight: 300 }}>Extract precise answers from any context using AI.</p>
                </header>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-main)', fontWeight: 600 }}>Context</label>
                        <textarea
                            value={context}
                            onChange={(e) => setContext(e.target.value)}
                            placeholder="Paste the paragraph here..."
                            style={{ width: '100%', height: '150px', padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', borderRadius: '15px', color: 'white', fontSize: '0.95rem', resize: 'none' }}
                            required
                        ></textarea>
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-main)', fontWeight: 600 }}>Question</label>
                        <input
                            type="text"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="What would you like to know?"
                            style={{ width: '100%', padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', borderRadius: '15px', color: 'white', fontSize: '0.95rem' }}
                            required
                        />
                    </div>
                    <button type="submit" className="button-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Thinking...' : '✨ Get Answer'}
                    </button>
                </form>

                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '40px', padding: '25px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', borderLeft: '4px solid #38bdf8' }}
                    >
                        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem', color: '#38bdf8' }}>Answer:</h3>
                        <p style={{ fontSize: '1.2rem', fontWeight: 600, margin: '0 0 15px 0' }}>{result.error || result.answer}</p>
                        {result.audio_url && (
                            <audio controls style={{ width: '100%' }}>
                                <source src={`http://localhost:5000${result.audio_url}`} type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default QAPage;

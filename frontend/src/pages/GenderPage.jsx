import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { classifyGender } from '../services/api';
import { Link } from 'react-router-dom';

const GenderPage = () => {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) return;

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('image', image);
            const data = await classifyGender(formData);
            setResult(data);
        } catch (err) {
            setResult({ error: 'Classification failed' });
        }
        setLoading(false);
    };

    return (
        <div className="container" style={{ maxWidth: '650px' }}>
            <Link to="/" style={{ color: 'var(--text-dim)', display: 'block', marginBottom: '20px' }}>← Back to Dashboard</Link>

            <div className="glass-card">
                <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>👤</div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Gender Classification</h2>
                    <p style={{ color: 'var(--text-dim)', fontWeight: 300 }}>Vision Transformer model to detect gender from images.</p>
                </header>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '25px', border: '2px dashed var(--card-border)', borderRadius: '20px', padding: '30px', textAlign: 'center' }}>
                        {preview ? (
                            <img src={preview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '15px', marginBottom: '15px' }} />
                        ) : (
                            <div style={{ fontSize: '3rem', opacity: 0.2, marginBottom: '10px' }}>📸</div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ display: 'none' }}
                            id="image-upload"
                        />
                        <label htmlFor="image-upload" className="button-primary" style={{ cursor: 'pointer', display: 'inline-block' }}>
                            {preview ? 'Change Image' : 'Select Image'}
                        </label>
                    </div>

                    <button type="submit" className="button-primary" style={{ width: '100%' }} disabled={loading || !image}>
                        {loading ? 'Analyzing...' : '✨ Classify Gender'}
                    </button>
                </form>

                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '40px', padding: '25px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', borderLeft: '4px solid #38bdf8', textAlign: 'center' }}
                    >
                        <h3 style={{ margin: '0 0 5px 0', fontSize: '1rem', color: 'var(--text-dim)' }}>Detected Gender:</h3>
                        <p style={{ fontSize: '2.5rem', fontWeight: 700, margin: 0, color: '#38bdf8' }}>{result.error || result.result}</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default GenderPage;

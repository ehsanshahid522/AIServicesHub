import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { analyzeSentiment } from '../services/api';
import { Link } from 'react-router-dom';

const SentimentPage = () => {
    const [activeTab, setActiveTab] = useState('text');
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [recordStatus, setRecordStatus] = useState('Ready to record');

    const mediaRecorder = useRef(null);
    const audioChunks = useRef([]);

    const handleTextSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('text', text);
            const data = await analyzeSentiment(formData);
            setResult(data);
        } catch (err) {
            setResult({ error: 'Failed to analyze sentiment' });
        }
        setLoading(false);
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder.current = new MediaRecorder(stream);
            audioChunks.current = [];

            mediaRecorder.current.ondataavailable = (event) => {
                audioChunks.current.push(event.data);
            };

            mediaRecorder.current.onstop = async () => {
                const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
                const formData = new FormData();
                formData.append('audio', audioBlob, 'recording.wav');
                setRecordStatus('Processing...');
                try {
                    const data = await analyzeSentiment(formData);
                    setResult(data);
                    setRecordStatus('Done!');
                } catch (err) {
                    setResult({ error: 'Failed to analyze audio' });
                    setRecordStatus('Error');
                }
            };

            mediaRecorder.current.start();
            setIsRecording(true);
            setRecordStatus('Listening...');
        } catch (err) {
            alert('Microphone access denied or error: ' + err);
        }
    };

    const stopRecording = () => {
        if (mediaRecorder.current && isRecording) {
            mediaRecorder.current.stop();
            setIsRecording(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '650px' }}>
            <Link to="/" style={{ color: 'var(--text-dim)', display: 'block', marginBottom: '20px' }}>← Back to Dashboard</Link>

            <div className="glass-card">
                <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎭</div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Sentiment Analysis</h2>
                    <p style={{ color: 'var(--text-dim)', fontWeight: 300 }}>Analyze the emotional tone of your text or voice instantly.</p>
                </header>

                <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '5px', borderRadius: '15px', marginBottom: '30px' }}>
                    <button
                        onClick={() => setActiveTab('text')}
                        style={{ flex: 1, padding: '12px', border: 'none', background: activeTab === 'text' ? 'rgba(255,255,255,0.1)' : 'transparent', color: 'white', borderRadius: '10px', cursor: 'pointer', fontWeight: 600 }}
                    >⌨️ Text Input</button>
                    <button
                        onClick={() => setActiveTab('voice')}
                        style={{ flex: 1, padding: '12px', border: 'none', background: activeTab === 'voice' ? 'rgba(255,255,255,0.1)' : 'transparent', color: 'white', borderRadius: '10px', cursor: 'pointer', fontWeight: 600 }}
                    >🎤 Voice Input</button>
                </div>

                {activeTab === 'text' ? (
                    <form onSubmit={handleTextSubmit}>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="How are you feeling today? Type here..."
                            style={{ width: '100%', height: '120px', padding: '20px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', borderRadius: '20px', color: 'white', fontSize: '1rem', resize: 'none', marginBottom: '20px' }}
                            required
                        ></textarea>
                        <button type="submit" className="button-primary" style={{ width: '100%' }} disabled={loading}>
                            {loading ? 'Analyzing...' : '✨ Analyze Text Sentiment'}
                        </button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center', padding: '30px', background: 'rgba(0,0,0,0.2)', borderRadius: '25px' }}>
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={isRecording ? stopRecording : startRecording}
                            style={{
                                width: '80px', height: '80px', borderRadius: '50%', border: 'none',
                                background: isRecording ? '#ef4444' : '#38bdf8', color: 'white', fontSize: '2rem', cursor: 'pointer',
                                boxShadow: isRecording ? '0 10px 30px rgba(239, 68, 68, 0.4)' : '0 10px 30px rgba(56, 189, 248, 0.4)',
                                marginBottom: '20px'
                            }}
                            animate={isRecording ? { scale: [1, 1.1, 1] } : {}}
                            transition={isRecording ? { repeat: Infinity, duration: 1.5 } : {}}
                        >🎤</motion.button>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{recordStatus}</p>
                    </div>
                )}

                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '40px', padding: '25px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', borderLeft: '4px solid #38bdf8' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: '#38bdf8' }}>
                            <span>✨</span>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Analysis Result:</h3>
                        </div>
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: 0 }}>
                            {result.error || result.result}
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default SentimentPage;

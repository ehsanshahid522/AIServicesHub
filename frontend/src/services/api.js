const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const analyzeSentiment = async (formData) => {
    const response = await fetch(`${API_BASE_URL}/sentiment`, {
        method: 'POST',
        body: formData,
    });
    return response.json();
};

export const generateText = async (text) => {
    const response = await fetch(`${API_BASE_URL}/textgen`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
    });
    return response.json();
};

export const translateText = async (text) => {
    const response = await fetch(`${API_BASE_URL}/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
    });
    return response.json();
};

export const classifyGender = async (formData) => {
    const response = await fetch(`${API_BASE_URL}/gender`, {
        method: 'POST',
        body: formData,
    });
    return response.json();
};

export const askQuestion = async (context, question) => {
    const response = await fetch(`${API_BASE_URL}/qa`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, question }),
    });
    return response.json();
};

# AI Services Hub - Deployment Guide

This project is optimized for a split deployment. 

## Frontend (Vercel)
The React app is located in the `frontend/` directory. 
- It is configured via `vercel.json` in the root.
- When deploying to Vercel, set the **Environment Variable** `VITE_API_URL` to your backend's public URL.

## Backend (Railway / Render / Hugging Face)
The Python Flask API should be deployed to a platform that supports large ML dependencies (`torch`, `transformers`).
- **Entry Point**: `app.py`
- **Port**: 5000 (standard) or use the `PORT` environment variable provided by the platform.
- Make sure to install from `requirements.txt`.

## Development
To run locally:
1. `python app.py` (Backend starts on port 5000)
2. `cd frontend && npm run dev` (Frontend starts on port 5173)

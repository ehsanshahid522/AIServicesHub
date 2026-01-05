from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import os
import numpy as np
from PIL import Image
from transformers import pipeline
from gtts import gTTS
import speech_recognition as sr
import librosa

# Try importing tensorflow, handle if missing
try:
    from tensorflow.keras.models import load_model
except ImportError:
    load_model = None

app = Flask(__name__)
CORS(app) # Enable CORS for React frontend
app.config['UPLOAD_FOLDER'] = 'static/uploads'
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# ---------------- MODELS ---------------- #
print("Loading models... please wait.")

# Helper to safely create pipelines without crashing the app on failure
def safe_pipeline(*args, **kwargs):
    try:
        return pipeline(*args, **kwargs)
    except Exception as e:
        print(f"Failed to load pipeline {args} {kwargs}: {e}")
        return None

# Optimized Models
sentiment_model = safe_pipeline("sentiment-analysis", model="cardiffnlp/twitter-roberta-base-sentiment-latest")
qa_model = safe_pipeline("question-answering", model="distilbert-base-cased-distilled-squad")
textgen_model = safe_pipeline("text-generation", model="gpt2")
translator = safe_pipeline("translation", model="Helsinki-NLP/opus-mt-en-ur")
stt_model = safe_pipeline("automatic-speech-recognition", model="openai/whisper-base")
gender_classifier = safe_pipeline("image-classification", model="prithivMLmods/Gender-Classifier-Mini")

# ---------------- ROUTES ---------------- #

@app.route('/')
def index():
    return jsonify({"status": "AI Services Hub API is running"})

# -------- GENDER CLASSIFICATION -------- #
@app.route('/api/gender', methods=['POST'])
def gender():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No image selected"}), 400

    try:
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)

        if gender_classifier:
            img = Image.open(filepath)
            results = gender_classifier(img)
            result = results[0]['label'].capitalize()
            return jsonify({"result": result})
        else:
            return jsonify({"error": "Gender model not loaded"}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# -------- TEXT GENERATION -------- #
@app.route('/api/textgen', methods=['POST'])
def textgen():
    data = request.get_json()
    if not data or 'text' not in data:
         # Fallback to form data if JSON entry fails
         text = request.form.get('text')
    else:
         text = data['text']
    
    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        result = textgen_model(text, max_length=50)[0]['generated_text']
        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# -------- TRANSLATION -------- #
@app.route('/api/translate', methods=['POST'])
def translate():
    data = request.get_json()
    if not data or 'text' not in data:
         text = request.form.get('text')
    else:
         text = data['text']

    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        result = translator(text)[0]['translation_text']
        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# -------- SENTIMENT (TEXT/VOICE) -------- #
@app.route('/api/sentiment', methods=['POST'])
def sentiment():
    typed_text = request.form.get('text', '').strip()
    audio_file = request.files.get('audio')
    
    text = ""
    if typed_text:
        text = typed_text
    elif audio_file:
        audio_filename = secure_filename(audio_file.filename)
        audio_path = os.path.join(app.config['UPLOAD_FOLDER'], audio_filename)
        audio_file.save(audio_path)
        
        if stt_model is None:
            return jsonify({"error": "STT model not available"}), 500
        
        try:
            audio_array, sampling_rate = librosa.load(audio_path, sr=16000)
            stt_result = stt_model(audio_array)
            text = stt_result.get('text', '').strip()
            if not text:
                 return jsonify({"error": "Could not understand audio"}), 400
        except Exception as e:
            return jsonify({"error": f"STT processing error: {str(e)}"}), 500
    else:
        # Check for JSON input
        data = request.get_json(silent=True)
        if data and 'text' in data:
            text = data['text']
        else:
            return jsonify({"error": "No input provided"}), 400

    if sentiment_model is None:
        return jsonify({"error": "Sentiment model not available"}), 500

    try:
        sentiment_data = sentiment_model(text)[0]
        label = sentiment_data.get('label', 'Unknown').capitalize()
        score = round(sentiment_data.get('score', 0) * 100, 1)
        
        questions_words = ["who", "what", "where", "when", "why", "how", "is", "are", "do", "does", "can", "could", "would", "should"]
        is_question = text.strip().endswith("?") or any(text.lower().startswith(q + " ") for q in questions_words)
        
        type_str = "Question" if is_question else "Statement"
        result = f"Text: \"{text}\" | Type: {type_str} | Sentiment: {label} (Confidence: {score}%)"
        return jsonify({"result": result, "label": label, "score": score, "type": type_str, "text": text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# -------- QUESTION ANSWERING -------- #
@app.route('/api/qa', methods=['POST'])
def qa():
    data = request.get_json(silent=True)
    if not data:
        context = request.form.get('context')
        question = request.form.get('question')
    else:
        context = data.get('context')
        question = data.get('question')

    if not context or not question:
        return jsonify({"error": "Context and question required"}), 400

    if qa_model is None:
        return jsonify({"error": "QA model not available"}), 500

    try:
        result = qa_model(question=question, context=context)
        answer = result.get('answer', str(result))
        
        # Generate TTS
        tts = gTTS(answer)
        audio_filename = 'answer.mp3'
        audio_path = os.path.join('static', audio_filename)
        tts.save(audio_path)
        
        return jsonify({
            "answer": answer,
            "audio_url": f"/static/{audio_filename}?" + str(os.path.getmtime(audio_path))
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)

from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

# Lazy-load models to save memory
_sentiment_pipeline = None
_classifier_pipeline = None
_summarizer_pipeline = None

def get_sentiment():
    global _sentiment_pipeline
    if _sentiment_pipeline is None:
        try:
            from transformers import pipeline
            _sentiment_pipeline = pipeline("sentiment-analysis", model="distilbert-base-uncased-finetuned-sst-2-english")
        except Exception as e:
            print(f"Failed to load sentiment model: {e}")
            return None
    return _sentiment_pipeline

def get_classifier():
    global _classifier_pipeline
    if _classifier_pipeline is None:
        try:
            from transformers import pipeline
            _classifier_pipeline = pipeline("zero-shot-classification", model="facebook/bart-large-mnli")
        except Exception as e:
            print(f"Failed to load classifier: {e}")
            return None
    return _classifier_pipeline

def get_summarizer():
    global _summarizer_pipeline
    if _summarizer_pipeline is None:
        try:
            from transformers import pipeline
            _summarizer_pipeline = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")
        except Exception as e:
            print(f"Failed to load summarizer: {e}")
            return None
    return _summarizer_pipeline

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok", "service": "geoscope-ml"})

@app.route('/analyze/sentiment', methods=['POST'])
def analyze_sentiment():
    data = request.get_json()
    text = data.get('text', '')
    if not text:
        return jsonify({"error": "No text provided"}), 400

    pipe = get_sentiment()
    if pipe is None:
        return fallback_sentiment(text)

    try:
        result = pipe(text[:512])[0]
        score = result['score'] if result['label'] == 'POSITIVE' else -result['score']
        label = 'positive' if score > 0.1 else 'negative' if score < -0.1 else 'neutral'
        return jsonify({"score": round(score, 3), "label": label})
    except Exception as e:
        return fallback_sentiment(text)

@app.route('/analyze/classify', methods=['POST'])
def classify():
    data = request.get_json()
    text = data.get('text', '')
    if not text:
        return jsonify({"error": "No text provided"}), 400

    labels = ["war", "diplomacy", "sanctions", "terrorism", "cyber warfare", "trade", "military", "nuclear", "humanitarian", "election"]
    pipe = get_classifier()
    if pipe is None:
        return jsonify({"type": "other", "confidence": 0})

    try:
        result = pipe(text[:512], candidate_labels=labels)
        return jsonify({"type": result['labels'][0], "confidence": round(result['scores'][0], 3)})
    except Exception:
        return jsonify({"type": "other", "confidence": 0})

@app.route('/analyze/summarize', methods=['POST'])
def summarize():
    data = request.get_json()
    text = data.get('text', '')
    if not text or len(text) < 100:
        return jsonify({"summary": text})

    pipe = get_summarizer()
    if pipe is None:
        return jsonify({"summary": text[:200] + "..."})

    try:
        result = pipe(text[:1024], max_length=130, min_length=30, do_sample=False)
        return jsonify({"summary": result[0]['summary_text']})
    except Exception:
        return jsonify({"summary": text[:200] + "..."})

def fallback_sentiment(text):
    lower = text.lower()
    neg = ['war','attack','kill','dead','destroy','crisis','threat','bomb','terror','violence','conflict','sanctions','tension']
    pos = ['peace','ceasefire','agreement','cooperation','treaty','aid','diplomacy','resolved','stability']
    n = sum(1 for w in neg if w in lower)
    p = sum(1 for w in pos if w in lower)
    if n > p:
        return jsonify({"score": round(-n/(n+p+1), 3), "label": "negative"})
    if p > n:
        return jsonify({"score": round(p/(n+p+1), 3), "label": "positive"})
    return jsonify({"score": 0, "label": "neutral"})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=True)

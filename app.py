from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import whisper
from googletrans import Translator
import os

app = Flask(__name__)
CORS(app)   # allow frontend requests

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

model = whisper.load_model("base")
translator = Translator()

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/transcribe", methods=["POST"])
def transcribe():

    if "file" not in request.files:
        return jsonify({"text": "No file uploaded"})

    file = request.files["file"]

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    print("File saved:", filepath)

    result = model.transcribe(filepath)

    transcription = result["text"]

    print("Transcription:", transcription)

    return jsonify({
        "text": transcription
    }), 200

@app.route("/translate", methods=["POST"])
def translate():

    data = request.json
    text = data["text"]
    lang = data["lang"]

    translated = translator.translate(text, dest=lang)

    return jsonify({
        "translated": translated.text
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
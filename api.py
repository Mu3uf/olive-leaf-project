import json
import tempfile
from pathlib import Path

import numpy as np
import tensorflow as tf
from flask import Flask, jsonify, request
from flask_cors import CORS
from PIL import Image, ImageOps

from image_validator import validate_olive_leaf

BASE_DIR = Path(__file__).resolve().parent
IMG_SIZE = 384

app = Flask(__name__)
CORS(app)  # allow the React app to call this API

# Load the model once at startup
model = tf.keras.models.load_model(BASE_DIR / "models" / "best_efficientnet.keras")
with open(BASE_DIR / "models" / "efficientnet_classes.json", encoding="utf-8") as f:
    CLASSES = json.load(f)


def check_olive(img):
    """Run image_validator.py on the uploaded image."""
    with tempfile.TemporaryDirectory() as temp_dir:
        path = Path(temp_dir) / "uploaded_image.jpg"
        img.save(path, format="JPEG")
        ok, _ = validate_olive_leaf(str(path))
    return ok


def predict(img):
    """Same preprocessing as training: stretch to 384x384, raw 0-255 pixels."""
    arr = tf.image.resize(np.array(img.convert("RGB")), (IMG_SIZE, IMG_SIZE))
    probs = model.predict(tf.expand_dims(arr, 0), verbose=0)[0]
    best = int(np.argmax(probs))
    return {
        "class": CLASSES[best],
        "confidence": float(probs[best]),
        "probabilities": {CLASSES[i]: float(probs[i]) for i in range(len(CLASSES))},
    }


@app.get("/health")
def health():
    return jsonify({"status": "ok", "classes": CLASSES})


@app.post("/predict")
def predict_route():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    try:
        image = ImageOps.exif_transpose(Image.open(request.files["image"].stream)).convert("RGB")
    except Exception:
        return jsonify({"error": "Could not open the image"}), 400

    if not check_olive(image):
        return jsonify({"accepted": False, "message": "Image rejected. Please upload an olive leaf image."})

    return jsonify({"accepted": True, "result": predict(image)})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False)
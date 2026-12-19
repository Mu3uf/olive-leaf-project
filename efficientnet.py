import json
import tempfile
from pathlib import Path

import numpy as np
import streamlit as st
import tensorflow as tf
from PIL import Image, ImageOps
from rembg import remove, new_session

from image_validator import validate_olive_leaf

# ==========================================
# 1. PAGE CONFIGURATION
# ==========================================

st.set_page_config(page_title="Olive Leaf - EfficientNetB0", page_icon="🌿", layout="wide")

st.markdown(
    """
    <style>
        .block-container {padding-top: 3rem; padding-bottom: 0.5rem;}
        header[data-testid="stHeader"] {height: 0;}
        footer {visibility: hidden;}
        [data-testid="stDecoration"] {display: none;}
        [data-testid="stImage"] img {max-height: 240px; width: auto; object-fit: contain;}
    </style>
    """,
    unsafe_allow_html=True,
)

# ==========================================
# 2. PATHS + MODEL
# ==========================================

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "best_efficientnet.keras"
CLASSES_PATH = BASE_DIR / "models" / "efficientnet_classes.json"
IMG_SIZE = 384


@st.cache_resource
def load_model():
    model = tf.keras.models.load_model(MODEL_PATH)
    with open(CLASSES_PATH, encoding="utf-8") as f:
        classes = json.load(f)
    return model, classes


@st.cache_resource
def get_rembg_session():
    return new_session("u2netp")


try:
    model, CLASSES = load_model()
except Exception as e:
    st.error(f"Could not load model: {e}")
    st.stop()

# ==========================================
# 3. HELPERS
# ==========================================


def check_olive(img):
    """Run image_validator.py on the ORIGINAL image."""
    with tempfile.TemporaryDirectory() as temp_dir:
        path = Path(temp_dir) / "uploaded_image.jpg"
        img.save(path, format="JPEG")
        ok, _ = validate_olive_leaf(str(path))
    return ok


def isolate_leaf(pil_im):
    """Remove the background, crop around the leaf, paste it on white."""
    im = ImageOps.exif_transpose(pil_im).convert("RGB")
    im.thumbnail((1024, 1024))

    cut = remove(im, session=get_rembg_session())
    alpha = cut.split()[3]
    bbox = alpha.getbbox()

    if bbox is None or (np.array(alpha) > 128).mean() < 0.03:
        return None

    margin = int(0.05 * max(cut.size))
    left, top, right, bottom = bbox
    cut = cut.crop((
        max(left - margin, 0), max(top - margin, 0),
        min(right + margin, cut.width), min(bottom + margin, cut.height),
    ))

    background = Image.new("RGB", cut.size, (255, 255, 255))
    background.paste(cut, mask=cut.split()[3])
    return background


def predict(img):
    """Same preprocessing as training: stretch to 384x384, raw 0-255 pixels."""
    arr = tf.image.resize(np.array(img.convert("RGB")), (IMG_SIZE, IMG_SIZE))
    return model.predict(tf.expand_dims(arr, 0), verbose=0)[0]


def show_result(title, img, probs):
    st.markdown(f"**{title}**")
    st.image(img)
    best = int(np.argmax(probs))
    st.markdown(f"### 🌿 {CLASSES[best].replace('_', ' ')}  ({probs[best] * 100:.1f}%)")
    for i in np.argsort(probs)[::-1]:
        st.progress(float(probs[i]), text=f"{CLASSES[i].replace('_', ' ')}: {probs[i] * 100:.1f}%")


# ==========================================
# 4. PAGE LAYOUT
# ==========================================

st.markdown("### 🌿 Olive Leaf Disease Detection - EfficientNetB0")

left, right = st.columns([1, 2], gap="large")

with left:
    uploaded_file = st.file_uploader("Upload an olive leaf image", type=["jpg", "jpeg", "png", "webp"])
    image = None
    clicked = False

    if uploaded_file is not None:
        try:
            image = ImageOps.exif_transpose(Image.open(uploaded_file)).convert("RGB")
            st.image(image)
            clicked = st.button("Predict Disease", type="primary")
        except Exception as e:
            st.error(f"Could not open the image: {e}")

with right:
    st.markdown("#### Result")

    if image is None:
        st.info("Upload an image to start.")
    elif not clicked:
        st.info("Click **Predict Disease** to see the result.")
    else:
        try:
            with st.spinner("Checking image..."):
                accepted = check_olive(image)

            if not accepted:
                st.error("❌ Image rejected. Please upload an olive leaf image.")
            else:
                with st.spinner("Analyzing the leaf..."):
                    probs_direct = predict(image)
                    clean = isolate_leaf(image)
                    probs_clean = predict(clean) if clean is not None else None

                col1, col2 = st.columns(2, gap="medium")
                with col1:
                    show_result("Case 1: validator → model (original image)", image, probs_direct)
                with col2:
                    if clean is None:
                        st.markdown("**Case 2: validator → background removal → model**")
                        st.error("❌ No leaf found after background removal.")
                    else:
                        show_result("Case 2: validator → background removal → model", clean, probs_clean)

                st.caption("This is an AI model prediction, not a confirmed agricultural diagnosis.")
        except Exception as e:
            st.error(f"Error processing image: {e}")
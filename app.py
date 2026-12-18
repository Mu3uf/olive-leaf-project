import tempfile
from pathlib import Path

import numpy as np
import pandas as pd
import streamlit as st
from joblib import load
from PIL import Image, ImageOps
from rembg import remove, new_session

from features import extract_features, group_slices, GROUPS
from image_validator import validate_olive_leaf


# ==========================================
# 1. PAGE CONFIGURATION
# ==========================================

st.set_page_config(
    page_title="Olive Leaf Disease Detection",
    page_icon="🌿",
    layout="wide"
)

st.markdown(
    """
    <style>
        .block-container {padding-top: 3rem; padding-bottom: 0.5rem;}
        header[data-testid="stHeader"] {height: 0;}
        footer {visibility: hidden;}
        [data-testid="stImage"] img {
            max-height: 260px;
            width: auto;
            object-fit: contain;
        [data-testid="stDecoration"] {display: none;}    
        }
    </style>
    """,
    unsafe_allow_html=True,
)


# ==========================================
# 2. PROJECT PATHS
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "outputs" / "svm_model.joblib"

MAPPING_PATH = (
    BASE_DIR / "data" / "Processed_Dataset" / "class_mapping.csv"
)

DEFAULT_CLASSES = {
    0: "Dasineura oleae",
    1: "Healthy",
    2: "Prays oleae",
    3: "Salinity",
    4: "nutrient_deficiency",
}


# ==========================================
# 3. LOAD SVM MODEL
# ==========================================

@st.cache_resource
def load_model():

    saved = load(MODEL_PATH)

    model = saved["model"]
    use = saved["use"]

    expected_groups = [
        "color", "lbp", "glcm", "gabor", "orient"
    ]

    if use != expected_groups:
        raise ValueError(f"Unexpected feature groups: {use}")

    if hasattr(model, "n_features_in_"):

        expected_features = sum(
            dict(GROUPS)[g] for g in use
        )

        if model.n_features_in_ != expected_features:
            raise ValueError(
                f"Model expects {model.n_features_in_} features, "
                f"but current configuration provides {expected_features}."
            )

    return model, use


@st.cache_data
def load_class_mapping():

    # the data/ folder is not on GitHub, so fall back to fixed names
    if MAPPING_PATH.exists():
        mapping = pd.read_csv(MAPPING_PATH)
        return dict(zip(mapping["label"], mapping["class"]))

    return DEFAULT_CLASSES


try:

    model, USE = load_model()
    id2name = load_class_mapping()

except Exception as e:

    st.error(f"Could not load model: {e}")
    st.stop()


# ==========================================
# 4. HELPERS: BACKGROUND REMOVAL + VALIDATION
# ==========================================

@st.cache_resource
def get_rembg_session():
    # "u2netp" is light (good for a small server).
    # Use "u2net" locally if you want better quality.
    return new_session("u2netp")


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
        max(left - margin, 0),
        max(top - margin, 0),
        min(right + margin, cut.width),
        min(bottom + margin, cut.height),
    ))

    background = Image.new("RGB", cut.size, (255, 255, 255))
    background.paste(cut, mask=cut.split()[3])

    return background


def check_olive(img):
    """Run the olive-leaf validator on a PIL image."""

    with tempfile.TemporaryDirectory() as temp_dir:

        path = Path(temp_dir) / "uploaded_image.jpg"
        img.save(path, format="JPEG")

        ok, _ = validate_olive_leaf(str(path))

    return ok


def predict_class(clean_image):
    """Extract features from the isolated leaf and run the SVM."""

    feature_vector = extract_features(clean_image)

    if feature_vector.shape != (165,):
        raise ValueError(
            f"Expected 165 features, got {feature_vector.shape}"
        )

    slices = group_slices()

    cols = np.concatenate([
        np.arange(slices[g].start, slices[g].stop)
        for g in USE
    ])

    X = feature_vector.reshape(1, -1)[:, cols]

    if X.shape[1] != model.n_features_in_:
        raise ValueError("Feature count does not match the trained model.")

    return id2name[int(model.predict(X)[0])]


# ==========================================
# 5. PAGE LAYOUT
# ==========================================

st.markdown("### 🌿 Olive Leaf Disease Detection")

left, right = st.columns([1, 1], gap="large")


# ---------- LEFT: upload + image + button ----------

with left:

    uploaded_file = st.file_uploader(
        "Upload an olive leaf image",
        type=["jpg", "jpeg", "png", "webp"]
    )

    image = None
    predict_clicked = False

    if uploaded_file is not None:

        try:
            image = Image.open(uploaded_file).convert("RGB")
            st.image(image)
            predict_clicked = st.button("Predict Disease", type="primary")
        except Exception as e:
            st.error(f"Could not open the image: {e}")


# ---------- RIGHT: result ----------

with right:

    st.markdown("#### Result")

    if image is None:
        st.info("Upload an image to start.")

    elif not predict_clicked:
        st.info("Click **Predict Disease** to see the result.")

    else:

        try:

            # STEP 1: validate the ORIGINAL image (before background removal)

            with st.spinner("Checking image..."):
                accepted = check_olive(image)

            if not accepted:

                st.error("❌ Image rejected. Please upload an olive leaf image.")

            else:

                # STEP 2 + 3 + 4: isolate leaf, extract features, predict

                with st.spinner("Analyzing the leaf..."):

                    clean = isolate_leaf(image)

                    predicted_class = (
                        predict_class(clean) if clean is not None else None
                    )

                if predicted_class is None:

                    st.error(
                        "❌ No leaf found in the image. "
                        "Please try a clearer photo."
                    )

                else:

                    st.success("Prediction completed!")

                    st.markdown(f"## 🌿 {predicted_class}")

                    st.caption(
                        "This is an AI model prediction, not a confirmed "
                        "agricultural diagnosis."
                    )

        except Exception as e:

            st.error(f"Error processing image: {e}")

import streamlit as st
import numpy as np
import pandas as pd

from pathlib import Path
from PIL import Image
from joblib import load

from features import extract_features, group_slices, GROUPS


# ==========================================
# 1. PAGE CONFIGURATION
# ==========================================

st.set_page_config(
    page_title="Olive Leaf Disease Detection",
    page_icon="🌿",
    layout="centered"
)


# ==========================================
# 2. PROJECT PATHS
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "outputs" / "svm_model.joblib"

MAPPING_PATH = (
    BASE_DIR / "data" / "Processed_Dataset" / "class_mapping.csv"
)


# ==========================================
# 3. LOAD MODEL AND CLASS MAPPING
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
        raise ValueError(
            f"Unexpected feature groups: {use}"
        )

    if hasattr(model, "n_features_in_"):
        expected_features = sum(
            dict(GROUPS)[g] for g in use
        )

        if model.n_features_in_ != expected_features:
            raise ValueError(
                f"Model expects {model.n_features_in_} features, "
                f"but current feature configuration provides "
                f"{expected_features}."
            )

    return model, use


@st.cache_data
def load_class_mapping():
    mapping = pd.read_csv(MAPPING_PATH)
    return dict(zip(mapping["label"], mapping["class"]))


try:
    model, USE = load_model()
    id2name = load_class_mapping()

except Exception as e:
    st.error(f"Could not load model or class mapping: {e}")
    st.stop()

import features

st.write("Loaded features.py:", features.__file__)
st.write("Selected groups:", USE)
st.write("Model classes:", model.classes_)
st.write("Class mapping:", id2name)
from PIL import Image

st.subheader("Segmentation Diagnostic")

black_image = Image.new("RGB", (384, 384), (0, 0, 0))

try:
    test_features = extract_features(black_image)
    st.error("Black image was accepted! Check segmentation.")

except Exception as e:
    st.success(f"Black image correctly rejected: {e}")
# ==========================================
# 4. PAGE DESIGN
# ==========================================

st.title("🌿 Olive Leaf Disease Detection")

st.write(
    "Upload an olive leaf image to predict its class "
    "using our trained SVM model."
)

st.divider()


# ==========================================
# 5. IMAGE UPLOAD
# ==========================================

uploaded_file = st.file_uploader(
    "Upload an olive leaf image",
    type=["jpg", "jpeg", "png", "webp"]
)


if uploaded_file is not None:

    try:
        image = Image.open(uploaded_file).convert("RGB")

        st.image(
            image,
            caption="Uploaded Olive Leaf",
            use_container_width=True
        )

        if st.button("Predict Disease", type="primary"):

            with st.spinner("Analyzing image..."):

                # Extract features using the NEW features.py
                feature_vector = extract_features(image)

                # Verify feature vector
                if feature_vector.shape != (165,):
                    raise ValueError(
                        f"Expected 165 features, got "
                        f"{feature_vector.shape}"
                    )

                # Select the same groups used during training
                slices = group_slices()

                cols = np.concatenate([
                    np.arange(
                        slices[g].start,
                        slices[g].stop
                    )
                    for g in USE
                ])

                X = feature_vector.reshape(1, -1)
                X = X[:, cols]

                # Verify selected features
                if X.shape[1] != model.n_features_in_:
                    raise ValueError(
                        "Feature count does not match the trained model."
                    )

                # Predict
                prediction = model.predict(X)[0]
                st.write("Raw prediction:", prediction)
                st.write("Predicted class:", id2name[int(prediction)])
                st.write("Feature shape:", X.shape)
                predicted_class = id2name[int(prediction)]

            st.success("Prediction completed!")

            st.subheader("Predicted Class")

            st.markdown(f"## 🌿 {predicted_class}")

            st.caption(
                "This is an AI model prediction, not a confirmed "
                "agricultural diagnosis."
            )

    except Exception as e:
        st.error(f"Error processing image: {e}")

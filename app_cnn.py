
import streamlit as st
import tensorflow as tf
import numpy as np
from pathlib import Path

# =====================================
# 1. Model Configuration
# =====================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "models" / "best_cnn.keras"

CLASS_NAMES = [
    "Dasineura oleae",
    "Healthy",
    "Prays oleae",
    "Salinity",
    "nutrient_deficiency"
]

IMG_SIZE = 224


# =====================================
# 2. Load Model
# =====================================

@st.cache_resource
def load_cnn_model():
    return tf.keras.models.load_model(MODEL_PATH)


model = load_cnn_model()


# =====================================
# 3. Page Design
# =====================================

st.set_page_config(
    page_title="Olive Leaf CNN",
    page_icon="🌿",
    layout="centered"
)

st.title("🌿 Olive Leaf Classification")
st.write("Upload an olive leaf image to predict its class.")

uploaded_file = st.file_uploader(
    "Upload Image",
    type=["jpg", "jpeg", "png"]
)


# =====================================
# 4. Image Prediction
# =====================================

if uploaded_file is not None:

    st.image(
        uploaded_file,
        caption="Uploaded Image",
        use_container_width=True
    )

    if st.button("Predict", type="primary"):

        try:
            # Decode image using TensorFlow
            image = tf.io.decode_image(
                uploaded_file.getvalue(),
                channels=3,
                expand_animations=False
            )

            image.set_shape([None, None, 3])

            # Same resizing approach used during training
            image = tf.image.resize(
                image,
                [IMG_SIZE, IMG_SIZE]
            )

            # Model expects pixel values in range 0-255
            # Rescaling(1./255) is already inside the model
            image = tf.expand_dims(image, axis=0)

            # Prediction
            predictions = model.predict(
                image,
                verbose=0
            )

            predicted_index = int(
                np.argmax(predictions[0])
            )

            predicted_class = CLASS_NAMES[predicted_index]

            confidence = float(
                predictions[0][predicted_index]
            )

            # Display result
            st.success(f"Prediction: {predicted_class}")

            st.metric(
                "Confidence",
                f"{confidence * 100:.2f}%"
            )

            # Display all class probabilities
            st.subheader("Class Probabilities")

            for i, class_name in enumerate(CLASS_NAMES):
                probability = float(predictions[0][i])

                st.write(
                    f"{class_name}: {probability * 100:.2f}%"
                )

                st.progress(probability)

        except Exception as e:
            st.error(f"Prediction error: {e}")

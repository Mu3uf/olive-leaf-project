# Olive Leaf Disease Detection

A web app that classifies olive leaf images into 5 categories (Healthy, Salinity, Dasineura, Prays, Nutrient Deficiency) using EfficientNetB0. A CLIP-based validator first rejects images that are not olive leaves.

Graduation project, Computer Vision (3007307), Al-Ahliyya Amman University.

## Project Structure

```
olive-leaf-project/
├── api.py               # Flask backend (/health, /predict)
├── image_validator.py   # CLIP olive-leaf validator
├── requirements.txt     # Python dependencies
├── models/              # Trained model files
└── frontend/            # React + Vite website
```

## Requirements

- Python 3.9+
- Node.js 18+ and npm

## 1. Clone the Project

```bash
git clone https://github.com/Mu3uf/olive-leaf-project.git
cd olive-leaf-project
```

## 2. Run the Backend

Open a terminal in the project folder:

```bash
# (optional) create a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac / Linux

# install the libraries
pip install -r requirements.txt

# start the server
python api.py
```

The backend runs on `http://localhost:8000`.
Check it at `http://localhost:8000/health`.

## 3. Run the Frontend

Open a **new** terminal (keep the backend running):

```bash
cd frontend
npm install
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`).

## How to Use

1. Open the **Detect** page.
2. Upload a clear photo of an olive leaf.
3. The system checks the image, predicts the disease, and shows the result with a description and recommended solution.

## Notes

- Start the backend **before** using the Detect page.
- The first run may take longer because the models are loaded into memory.
- Frontend and backend must run at the same time.

## Team

- Musab Fares Fawaz Al-Hamad
- Mohammad Haitham Abdulkareem Al-Najdawi
- Mohammad Yousef Suleiman Obeidat
- Hussein Mohammad Hussein Al-Khazaleh

Supervisor: Dr. Mohammad Alhawarat
Contact: 202120474@ammanu.edu.jo
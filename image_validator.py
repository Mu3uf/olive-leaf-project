
import torch
from PIL import Image
from transformers import CLIPProcessor, CLIPModel
from pathlib import Path

# ==========================================
# 1. LOAD CLIP MODEL
# ==========================================

MODEL_NAME = "openai/clip-vit-base-patch32"

device = "cuda" if torch.cuda.is_available() else "cpu"

print("Loading CLIP model...")

model = CLIPModel.from_pretrained(MODEL_NAME).to(device)
processor = CLIPProcessor.from_pretrained(MODEL_NAME)

model.eval()

print(f"CLIP loaded successfully on {device}")


# ==========================================
# 2. TEXT PROMPTS
# ==========================================

OLIVE_PROMPTS = [
    "a close-up botanical photograph of an Olea europaea leaf",
    "an olive tree leaf with a narrow elongated elliptical shape",
    "a real olive leaf with a silvery green underside",
    "a single olive leaf with a pointed tip and smooth edges",
    "olive tree foliage with narrow lance-shaped leaves",
    "a photograph of olive leaves attached to an olive tree branch",
    "an olive leaf showing natural olive tree leaf characteristics",
]

NEGATIVE_PROMPTS = [
    "a photograph of a citrus tree leaf",
    "a photograph of a mango tree leaf",
    "a photograph of an apple tree leaf",
    "a photograph of a fig tree leaf",
    "a photograph of a grapevine leaf",
    "a photograph of a mulberry tree leaf",
    "a photograph of a different tree species leaf",
    "a photograph of a generic green leaf",
    "a photograph of a car",
    "a photograph of a person",
    "a photograph of a building",
    "a photograph of an animal",
    "a photograph of an object that is not a plant",
]


# ==========================================
# 3. VALIDATION FUNCTION
# ==========================================


def validate_olive_leaf(image_path, margin_threshold=0.0):

    image_path = Path(image_path)

    if not image_path.exists():
        print(f"Error: Image not found: {image_path}")
        return False, None

    image = Image.open(image_path).convert("RGB")

    all_prompts = OLIVE_PROMPTS + NEGATIVE_PROMPTS

    inputs = processor(
        text=all_prompts,
        images=image,
        return_tensors="pt",
        padding=True
    )

    inputs = {k: v.to(device) for k, v in inputs.items()}

    with torch.no_grad():
        outputs = model(**inputs)

        image_features = torch.nn.functional.normalize(
            outputs.image_embeds, dim=-1
        )

        text_features = torch.nn.functional.normalize(
            outputs.text_embeds, dim=-1
        )

        similarities = (image_features @ text_features.T)[0]

    olive_scores = similarities[:len(OLIVE_PROMPTS)]
    negative_scores = similarities[len(OLIVE_PROMPTS):]

    # Average similarity
    avg_olive_score = olive_scores.mean().item()
    avg_negative_score = negative_scores.mean().item()

    margin = avg_olive_score - avg_negative_score

    best_olive_score = olive_scores.max().item()
    best_negative_score = negative_scores.max().item()

    print("\n========== RESULTS ==========")

    print(f"Average Olive Score:    {avg_olive_score:.4f}")
    print(f"Average Negative Score: {avg_negative_score:.4f}")

    print(f"Best Olive Score:       {best_olive_score:.4f}")
    print(f"Best Negative Score:    {best_negative_score:.4f}")

    print(f"Average Margin:         {margin:.4f}")

    accepted = margin >= margin_threshold

    print("\n========== DECISION ==========")

    print("OLIVE LEAF" if accepted else "NOT CONFIRMED AS OLIVE LEAF")
    print(f"Accepted: {accepted}")

    return accepted, margin

    # ======================================
    # DISPLAY RESULTS
    # ======================================

    print("\n========== SIMILARITY RESULTS ==========")

    print("\nOlive prompts:")

    for prompt, score in zip(OLIVE_PROMPTS, olive_scores):
        print(f"{score.item():.4f} | {prompt}")

    print("\nNegative prompts:")

    for prompt, score in zip(NEGATIVE_PROMPTS, negative_scores):
        print(f"{score.item():.4f} | {prompt}")

    print("\n========== FINAL COMPARISON ==========")

    print(f"Best olive score:    {best_olive_score:.4f}")
    print(f"Best negative score: {best_negative_score:.4f}")
    print(f"Margin:              {margin:.4f}")

    print(f"\nBest olive prompt: {best_olive_prompt}")
    print(f"Best negative prompt: {best_negative_prompt}")

    # ======================================
    # DECISION
    # ======================================

    accepted = margin >= margin_threshold

    print("\n========== DECISION ==========")

    if accepted:
        print("RESULT: OLIVE LEAF")
    else:
        print("RESULT: NOT CONFIRMED AS OLIVE LEAF")

    print(f"Accepted: {accepted}")
    print(f"Threshold: {margin_threshold:.4f}")

    return accepted, margin


# ==========================================
# 4. TEST IMAGES
# ==========================================

if __name__ == "__main__":

    test_images = {
        "Car": r"C:\Users\user\Downloads\images (2).jpg",

        "Olive Leaf": r"C:\Users\user\Downloads\WhatsApp Image 2026-12-15 at 8.32.44 AM.jpeg",

        "Other Tree Leaf 1": r"C:\Users\user\Downloads\images (3).jpg",

        "Olive Leaf Held by Hand": r"C:\Users\user\Downloads\WhatsApp Image 2026-12-15 at 8.33.26 AM.jpeg",

        "Other Tree Leaf 2": r"C:\Users\user\Downloads\images (4).jpg"
    }

    results = []

    for name, path in test_images.items():

        print("\n\n")
        print("=" * 60)
        print(f"TESTING: {name}")
        print("=" * 60)

        accepted, margin = validate_olive_leaf(
            path,
            margin_threshold=0.02
        )

        results.append((name, accepted, margin))

    # ======================================
    # FINAL SUMMARY
    # ======================================

    print("\n\n")
    print("=" * 60)
    print("FINAL TEST SUMMARY")
    print("=" * 60)

    for name, accepted, margin in results:

        if margin is None:
            print(f"{name}: ERROR")
        else:
            result = "OLIVE LEAF" if accepted else "NOT CONFIRMED"
            print(
                f"{name:30} | {result:15} | Margin: {margin:.4f}"
            )

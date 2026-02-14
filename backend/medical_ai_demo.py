import numpy as np
from PIL import Image

# --------- Auto Sample Image Generator ---------
def generate_sample_xray():
    # Random grayscale image generate karega (demo ke liye)
    img = np.random.randint(50, 200, (224,224,3), dtype=np.uint8)
    return Image.fromarray(img)

# --------- Chest Disease Detection (Demo Logic) ---------
def analyze_chest(img):
    arr = np.array(img)
    mean_pixel = np.mean(arr)

    if mean_pixel < 95:
        return "Pneumonia"
    elif mean_pixel < 120:
        return "Tuberculosis"
    else:
        return "Normal Chest"

# --------- Liver Disease Detection (Demo Logic) ---------
def analyze_liver(img):
    arr = np.array(img)
    mean_pixel = np.mean(arr)

    if mean_pixel < 100:
        return "Fatty Liver"
    elif mean_pixel < 130:
        return "Liver Infection"
    else:
        return "Normal Liver"

# --------- Kidney Disease Detection (Demo Logic) ---------
def analyze_kidney(img):
    arr = np.array(img)
    mean_pixel = np.mean(arr)

    if mean_pixel < 90:
        return "Kidney Stone"
    elif mean_pixel < 120:
        return "Kidney Infection"
    else:
        return "Normal Kidney"

# --------- Main Program ---------
print("🔬 AI Medical Image Analysis System (DEMO)")

img = generate_sample_xray()

chest_result = analyze_chest(img)
liver_result = analyze_liver(img)
kidney_result = analyze_kidney(img)

print("\n🫁 Chest Report:", chest_result)
print("🧬 Liver Report:", liver_result)
print("🫘 Kidney Report:", kidney_result)

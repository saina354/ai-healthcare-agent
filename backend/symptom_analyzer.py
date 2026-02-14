def analyze_symptoms(text):
    text = text.lower()

    if "fever" in text and "cough" in text:
        return "Flu"
    elif "chest pain" in text:
        return "Heart Disease"
    elif "headache" in text and "vomiting" in text:
        return "Migraine"
    elif "thirst" in text and "frequent urination" in text:
        return "Diabetes"
    else:
        return "General Illness"

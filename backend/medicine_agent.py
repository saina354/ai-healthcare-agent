def recommend_medicine(disease):

    medicines = {
        "Flu": ["Paracetamol", "Rest", "Warm Fluids"],
        "Heart Disease": ["Aspirin", "Consult Cardiologist"],
        "Migraine": ["Ibuprofen", "Dark Room Rest"],
        "Diabetes": ["Insulin", "Low Sugar Diet"],
        "Pneumonia": ["Azithromycin", "Steam Inhalation"],
        "Normal": ["No Medicine Needed"],
        "General Illness": ["Vitamin C", "Rest"]
    }

    return medicines.get(disease, ["Consult Doctor"])

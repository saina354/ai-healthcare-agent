from flask import Flask, request, jsonify
from flask_cors import CORS
from symptom_analyzer import analyze_symptoms
from xray_agent import analyze_xray
from medicine_agent import recommend_medicine

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "AI Healthcare Assistant API is Running 🚀"

@app.route("/symptoms", methods=["POST"])
def symptoms():
    data = request.json
    symptoms_text = data.get("symptoms")
    disease = analyze_symptoms(symptoms_text)
    medicine = recommend_medicine(disease)
    return jsonify({"disease": disease, "medicine": medicine})

@app.route("/xray", methods=["POST"])
def xray():
    file = request.files['image']
    result = analyze_xray(file)
    medicine = recommend_medicine(result)
    return jsonify({"disease": result, "medicine": medicine})

if __name__ == "__main__":
    app.run(debug=True)

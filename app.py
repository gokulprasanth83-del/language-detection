from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

# Load model & vectorizer using absolute paths
model = joblib.load(r"C:\Users\Dell\Downloads\Language detection\Language detection\Language Detection.csv\backend\model.pkl")
cv = joblib.load(r"C:\Users\Dell\Downloads\Language detection\Language detection\Language Detection.csv\backend\vectorizer.pkl")

app = Flask(__name__)
CORS(app)  # ✅ enable CORS

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    text = data.get("text", "")
    transformed = cv.transform([text]).toarray()
    prediction = model.predict(transformed)
    return jsonify({"language": prediction[0]})

if __name__ == "__main__":
    app.run(debug=True)
from flask import Flask, request, jsonify
import joblib
import traceback
import os

# Load model + vectorizer
model_path = os.path.join("..", "models", "nb_calibrated.joblib")
vectorizer_path = os.path.join("..", "models", "tfidf_vectorizer.joblib")

clf = joblib.load(model_path)
tfidf = joblib.load(vectorizer_path)

app = Flask(__name__)

@app.route("/")
def home():
    return "Fake News Detection API is running!"

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        text = data.get("text", "")

        if not text:
            return jsonify({"error": "No text provided"}), 400

        X = tfidf.transform([text])
        proba = clf.predict_proba(X)[0]
        pred = clf.predict(X)[0]

        return jsonify({
            "prediction": pred,
            "probabilities": {
                clf.classes_[0]: float(proba[0]),
                clf.classes_[1]: float(proba[1])
            }
        })

    except Exception as e:
        return jsonify({"error": str(e), "trace": traceback.format_exc()}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)

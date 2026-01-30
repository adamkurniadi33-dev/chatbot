from flask import Flask, render_template, request, jsonify
import pickle
import os
import string
from util.parser import JSONParser

app = Flask(__name__)

# load model
model_path = os.path.join(os.path.dirname(__file__), "model_chatbot.pkl")
if not os.path.exists(model_path):
    raise FileNotFoundError(f"Model file not found at {model_path}")

with open(model_path, "rb") as f:
    model = pickle.load(f)

# load intents
jp = JSONParser()
jp.parse(os.path.join(os.path.dirname(__file__), "data/intents.json"))

def preprocess(chat):
    """Preprocessing text sama seperti saat training"""
    chat = chat.lower()
    tandabaca = tuple(string.punctuation)
    chat = ''.join(ch for ch in chat if ch not in tandabaca)
    return chat

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        print("[DEBUG] Menerima request POST ke /chat")
        user_msg = request.json["message"]
        print(f"[DEBUG] User message: {user_msg}")
        
        # preprocessing
        user_msg_prep = preprocess(user_msg)
        print(f"[DEBUG] Message setelah preprocessing: {user_msg_prep}")
        
        # get prediction dengan probability
        proba = model.predict_proba([user_msg_prep])[0]
        print(f"[DEBUG] Probability array: {proba}")
        print(f"[DEBUG] Model classes: {model.classes_}")
        
        max_prob = max(proba)
        print(f"[DEBUG] Max probability: {max_prob}")
        
        if max_prob < 0.2:
            reply = "Maaf kak, aku ga ngerti :("
            print(f"[DEBUG] Confidence terlalu rendah, menggunakan default reply")
        else:
            prediction = model.predict([user_msg_prep])[0]
            print(f"[DEBUG] Prediction intent: {prediction}")
            reply = jp.get_response(prediction)
            print(f"[DEBUG] Reply: {reply}")
        
        print(f"[DEBUG] Sending response: success=True, reply={reply}")
        return jsonify({"reply": reply, "success": True})
    except Exception as e:
        import traceback
        print(f"[ERROR] Exception occurred: {str(e)}")
        print(traceback.format_exc())
        return jsonify({"reply": f"Error: {str(e)}", "success": False}), 400

if __name__ == "__main__":
    app.run(debug=True)

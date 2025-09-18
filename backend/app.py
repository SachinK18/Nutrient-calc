import os
import json
import datetime
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
from PIL import Image
import google.generativeai as genai

load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
CORS(app)
db = SQLAlchemy(app)

try:
    genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
    model = genai.GenerativeModel('gemini-1.5-flash')
except Exception as e:
    print(f"Error configuring Gemini AI: {e}")
    model = None

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(120), nullable=False)

    def __repr__(self):
        return f'<User {self.username}>'

with app.app_context():
    db.create_all()

@app.route('/analyze', methods=['POST'])
def analyze():
    if not model:
        return jsonify({"error": "AI model is not configured correctly."}), 500
    if 'image' not in request.files:
        return jsonify({"error": "No image file provided"}), 400
    try:
        img = Image.open(request.files['image'])
        prompt = """
        You are an expert nutritionist. Analyze the attached food image and provide nutritional information.
        Respond ONLY with a valid JSON object in this format:
        {"food_name": "string", "nutrients": {"calories": number, "protein_grams": number, "carbohydrates_grams": number, "fat_grams": number}}
        Do not include any other text, code blocks, or markdown. Just the JSON.
        Example: {"food_name": "Chicken Salad", "nutrients": {"calories": 350, "protein_grams": 30, "carbohydrates_grams": 20, "fat_grams": 15}}
        """
        try:
            response = model.generate_content([prompt, img])
        except Exception as genai_err:
            raise ValueError(f"AI generation failed: {genai_err}")
        print(f"Raw response: {response.text}")
        cleaned_response = response.text.strip()
        cleaned_response = cleaned_response.replace('```json', '').replace('```', '').strip()
        print(f"Cleaned response: {cleaned_response}")
        if not cleaned_response:
            raise ValueError("Empty response from AI")
        try:
            data = json.loads(cleaned_response)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON from AI: {e}")
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": f"An internal error occurred: {e}"}), 500

@app.route('/generate-diet-plan', methods=['POST'])
def generate_diet_plan():
    """Generates a diet plan based on nationality."""
    if not model:
        return jsonify({"error": "AI model is not configured correctly."}), 500

    data = request.get_json()
    if not data or 'nationality' not in data:
        return jsonify({"error": "Nationality not provided"}), 400

    nationality = data['nationality']

    try:
        prompt = f"""
        You are a nutritionist. Generate a simple and concise one-day diet plan for an average adult from {nationality}.
        Return your response as a single, valid JSON object ONLY. Do not include any markdown formatting like ```json.
        The JSON should have a main key "plan" which is an object containing keys for "breakfast", "lunch", "dinner", and "snacks".
        Each of these keys should have a string value describing the meal suggestion.
        Example: {{"plan": {{"breakfast": "Oatmeal with fruits", "lunch": "Grilled chicken salad", "dinner": "Salmon with vegetables", "snacks": "A handful of almonds"}}}}
        """

        response = model.generate_content(prompt)
        cleaned_response = response.text.strip().replace('```json', '').replace('```', '').strip()
        if not cleaned_response:
            raise ValueError("Empty response from AI")
        try:
            diet_plan = json.loads(cleaned_response)
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON from AI: {e}")

        return jsonify(diet_plan)

    except Exception as e:
        print(f"Error during diet plan generation: {e}")
        return jsonify({"error": "Failed to parse the diet plan from AI. Please try again."}), 500

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not all([username, email, password]):
        return jsonify({"error": "Username, email, and password are required"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already registered"}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({"error": "Username already taken"}), 400

    try:
        user = User(
            username=username,
            email=email,
            password_hash=generate_password_hash(password)
        )
        db.session.add(user)
        db.session.commit()

        token = jwt.encode({
            'user_id': user.id,
            'email': user.email,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'], algorithm='HS256')

        return jsonify({
            "message": "User registered successfully",
            "token": token,
            "user": {"id": user.id, "username": user.username, "email": user.email}
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Registration failed"}), 500

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()
    if user and check_password_hash(user.password_hash, password):
        token = jwt.encode({
            'user_id': user.id,
            'email': user.email,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'], algorithm='HS256')

        return jsonify({
            "message": "Login successful",
            "token": token,
            "user": {"id": user.id, "username": user.username, "email": user.email}
        })
    else:
        return jsonify({"error": "Invalid email or password"}), 401

if __name__ == '__main__':
    app.run(debug=True, port=5000)

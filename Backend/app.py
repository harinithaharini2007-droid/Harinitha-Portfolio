from pathlib import Path
from flask import Flask, request, jsonify, send_from_directory
from database import create_table, save_message

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "Frontend"

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")

create_table()

@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request"}), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({"error": "All fields are required"}), 400

    if len(name) > 100 or len(email) > 254 or len(message) > 2000:
        return jsonify({"error": "Input is too long"}), 400

    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({"error": "Enter a valid email"}), 400

    save_message(name, email, message)

    return jsonify({
        "message": "Your message was saved successfully!"
    }), 201


if __name__ == "__main__":
    app.run(debug=True)

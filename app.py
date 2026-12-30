from flask import Flask, jsonify, request, send_from_directory
from datetime import datetime
import webbrowser
import os

# VYOM AI BACKEND

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__)


# HOME PAGE
@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


# CSS FILE
@app.route("/style.css")
def css():
    return send_from_directory(BASE_DIR, "style.css")


# JAVASCRIPT FILE
@app.route("/script.js")
def javascript():
    return send_from_directory(BASE_DIR, "script.js")


# SYSTEM STATUS
@app.route("/api/status")
def system_status():

    return jsonify({
        "name": "VYOM",
        "status": "ONLINE",
        "message": "VYOM AI system is running successfully.",
        "time": datetime.now().strftime("%I:%M:%S %p"),
        "date": datetime.now().strftime("%d-%m-%Y")
    })


# AI COMMAND API
@app.route("/api/command", methods=["POST"])
def process_command():

    data = request.get_json(silent=True) or {}

    command = data.get("command", "").strip().lower()

    if not command:
        return jsonify({
            "success": False,
            "response": "Please enter a command."
        }), 400

    if "hello" in command or "hi" in command:
        answer = "Hello Commander! VYOM is ready to assist you."

    elif "your name" in command or "who are you" in command:
        answer = "I am VYOM, your personal artificial intelligence assistant."

    elif "time" in command:
        answer = "The current time is " + datetime.now().strftime("%I:%M %p")

    elif "date" in command:
        answer = "Today's date is " + datetime.now().strftime("%d %B %Y")

    elif "open google" in command:
        answer = "Google command received. Use the dashboard to open Google."

    elif "open youtube" in command:
        answer = "YouTube command received. Use the dashboard to open YouTube."

    else:
        answer = (
            "Commander, I received your command: "
            + command
            + ". Advanced AI integration is coming soon."
        )

    return jsonify({
        "success": True,
        "assistant": "VYOM",
        "response": answer
    })


# RUN VYOM
if __name__ == "__main__":

    print("\n================================")
    print("       VYOM AI INITIALIZED")
    print("================================")
    print("Status: ONLINE")
    print("Dashboard: http://127.0.0.1:5000")
    print("================================\n")

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
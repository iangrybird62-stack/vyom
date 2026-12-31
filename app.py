from flask import Flask, jsonify, request, send_from_directory
from datetime import datetime
from urllib.request import Request, urlopen
from urllib.error import URLError
import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__)

OLLAMA_URL = "http://127.0.0.1:11434/api/chat"
MODEL = "qwen2.5:1.5b"


@app.route("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/style.css")
def css():
    return send_from_directory(BASE_DIR, "style.css")


@app.route("/script.js")
def javascript():
    return send_from_directory(BASE_DIR, "script.js")


@app.route("/api/status")
def status():
    return jsonify({
        "name": "VYOM",
        "status": "ONLINE",
        "time": datetime.now().strftime("%I:%M:%S %p")
    })


@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}
    messages = data.get("messages", [])

    if not messages:
        return jsonify({"error": "Please enter a message."}), 400

    safe_messages = [{
        "role": "system",
        "content": (
            "You are VYOM, a helpful, intelligent personal AI assistant. "
            "Address the user as Commander occasionally. "
            "Answer clearly, naturally and helpfully."
        )
    }]

    for message in messages[-20:]:
        role = message.get("role")
        content = message.get("content")

        if role not in ("user", "assistant"):
            continue

        if not isinstance(content, str):
            continue

        safe_messages.append({
            "role": role,
            "content": content[:8000]
        })

    payload = {
        "model": MODEL,
        "messages": safe_messages,
        "stream": False
    }

    try:
        body = json.dumps(payload).encode("utf-8")

        req = Request(
            OLLAMA_URL,
            data=body,
            headers={"Content-Type": "application/json"},
            method="POST"
        )

        with urlopen(req, timeout=180) as response:
            result = json.loads(response.read().decode("utf-8"))

        reply = result.get("message", {}).get("content", "")

        if not reply:
            raise ValueError("The AI returned an empty response.")

        return jsonify({
            "success": True,
            "assistant": "VYOM",
            "reply": reply
        })

    except URLError:
        return jsonify({
            "error": (
                "Cannot connect to Ollama. "
                "Please start Ollama and download the AI model."
            )
        }), 503

    except Exception as error:
        return jsonify({
            "error": str(error)
        }), 500


if __name__ == "__main__":
    print("\n================================")
    print("       VYOM AI INITIALIZED")
    print("================================")
    print("AI Model:", MODEL)
    print("Dashboard: http://127.0.0.1:5000")
    print("================================\n")

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
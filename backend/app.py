import os
import re
import time
from collections import defaultdict, deque

import requests
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)

origins = [o.strip() for o in os.getenv("FRONTEND_ORIGINS", "http://localhost:5173").split(",") if o.strip()]
CORS(app, resources={r"/api/*": {"origins": origins}})

BREVO_API_KEY = os.getenv("BREVO_API_KEY")
MAIL_TO = os.getenv("MAIL_TO")
MAIL_FROM = os.getenv("MAIL_FROM") or MAIL_TO
BREVO_URL = "https://api.brevo.com/v3/smtp/email"

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
WINDOW_SECONDS = 600
MAX_PER_WINDOW = 5
_hits = defaultdict(deque)


def client_ip():
    forwarded = request.headers.get("X-Forwarded-For", "")
    return forwarded.split(",")[0].strip() or request.remote_addr or "unknown"


def rate_limited(ip):
    now = time.time()
    hits = _hits[ip]
    while hits and now - hits[0] > WINDOW_SECONDS:
        hits.popleft()
    if len(hits) >= MAX_PER_WINDOW:
        return True
    hits.append(now)
    return False


def bad_request(message):
    return jsonify(error=message), 400


@app.get("/api/health")
def health():
    return jsonify(status="ok")


@app.post("/api/contact")
def contact():
    data = request.get_json(silent=True) or {}

    if data.get("website"):
        return jsonify(ok=True)

    name = " ".join(str(data.get("name", "")).split())
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()

    if not 1 <= len(name) <= 100:
        return bad_request("Please enter your name.")
    if not EMAIL_RE.match(email) or len(email) > 200:
        return bad_request("Please enter a valid email address.")
    if not 10 <= len(message) <= 2000:
        return bad_request("Your message should be between 10 and 2000 characters.")

    if rate_limited(client_ip()):
        return jsonify(error="Too many messages. Please try again in a few minutes."), 429

    if not (BREVO_API_KEY and MAIL_TO and MAIL_FROM):
        app.logger.error("BREVO_API_KEY, MAIL_TO or MAIL_FROM is not set")
        return jsonify(error="Email is not configured on the server."), 500

    payload = {
        "sender": {"name": "Portfolio contact form", "email": MAIL_FROM},
        "to": [{"email": MAIL_TO}],
        "replyTo": {"email": email, "name": name},
        "subject": f"Portfolio inquiry from {name}",
        "textContent": f"Name: {name}\nEmail: {email}\n\n{message}",
    }

    try:
        response = requests.post(
            BREVO_URL,
            json=payload,
            headers={"api-key": BREVO_API_KEY, "accept": "application/json"},
            timeout=15,
        )
    except requests.RequestException:
        app.logger.exception("Could not reach Brevo")
        return jsonify(error="Could not send your message right now. Please try again."), 502

    if response.status_code >= 300:
        app.logger.error("Brevo error %s: %s", response.status_code, response.text)
        return jsonify(error="Could not send your message right now. Please try again."), 502

    return jsonify(ok=True)


if __name__ == "__main__":
    app.run(port=int(os.getenv("PORT", 5000)), debug=True)

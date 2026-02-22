from flask import Flask, redirect, url_for, session, jsonify
from flask_cors import CORS
from authlib.integrations.flask_client import OAuth
import os

app = Flask(__name__)

# Secret key
app.secret_key = os.environ.get("FLASK_SECRET_KEY", "dev_secret")

# Enable CORS for frontend (cookies allowed)
CORS(app, supports_credentials=True)

oauth = OAuth(app)

# Google OAuth using OpenID metadata
google = oauth.register(
    name="google",
    client_id=os.environ.get("GOOGLE_CLIENT_ID"),
    client_secret=os.environ.get("GOOGLE_CLIENT_SECRET"),
    server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
    client_kwargs={
        "scope": "openid email profile"
    }
)

@app.route("/login/google")
def login_google():
    redirect_uri = url_for("authorize_google", _external=True)
    return google.authorize_redirect(redirect_uri)

@app.route("/login/google/callback")
def authorize_google():
    token = google.authorize_access_token()

    # Get user info (no nonce required)
    user_info = token.get("userinfo")

    if not user_info:
        return jsonify({"error": "Failed to fetch user info"}), 400

    # Save user
    session["user"] = user_info

    return redirect(os.environ.get("FRONTEND_URL", "http://localhost:5173/"))

@app.route("/api/user")
def get_user():
    user = session.get("user")
    if user:
        return jsonify(user)
    return jsonify({"logged_in": False}), 401

@app.route("/logout")
def logout():
    # Clear session
    session.clear()

    # Redirect frontend and delete cookie
    response = redirect(os.environ.get("FRONTEND_URL", "http://localhost:5173/"))
    response.delete_cookie("session")

    return response

if __name__ == "__main__":
    app.run(debug=True)

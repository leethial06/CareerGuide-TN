import re
from flask import Blueprint, request, jsonify, g
from pymysql.err import IntegrityError
from db import query_one, execute
from auth import hash_password, verify_password, create_token, student_required, admin_required

auth_bp = Blueprint("auth", __name__)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@auth_bp.post("/api/auth/register")
def student_register():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    twelfth_group = (data.get("twelfth_group") or "").strip()
    career_interest = (data.get("career_interest") or "").strip()

    if len(name) < 2:
        return jsonify({"error": "Name must be at least 2 characters."}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"error": "Please provide a valid email address."}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400
    if not twelfth_group:
        return jsonify({"error": "Please select your 12th standard group."}), 400
    if not career_interest:
        return jsonify({"error": "Please select your career interest."}), 400

    pw_hash = hash_password(password)
    try:
        student_id, _ = execute(
            """
            INSERT INTO students (name, email, password_hash, twelfth_group, career_interest)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (name, email, pw_hash, twelfth_group, career_interest),
        )
    except IntegrityError:
        return jsonify({"error": "An account with this email already exists."}), 409

    token = create_token(student_id, "student", email, name)
    return jsonify({
        "token": token,
        "user": {
            "id": student_id,
            "name": name,
            "email": email,
            "twelfth_group": twelfth_group,
            "career_interest": career_interest,
            "role": "student",
        },
    }), 201


@auth_bp.post("/api/auth/login")
def student_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400

    student = query_one(
        """
        SELECT id, name, email, password_hash, twelfth_group, career_interest, created_at
        FROM students WHERE email = %s
        """,
        (email,),
    )
    if not student or not verify_password(password, student["password_hash"]):
        return jsonify({"error": "Invalid email or password."}), 401

    token = create_token(student["id"], "student", student["email"], student["name"])
    return jsonify({
        "token": token,
        "user": {
            "id": student["id"],
            "name": student["name"],
            "email": student["email"],
            "twelfth_group": student["twelfth_group"],
            "career_interest": student["career_interest"],
            "role": "student",
        },
    })


@auth_bp.get("/api/auth/me")
@student_required
def student_me():
    student = query_one(
        """
        SELECT id, name, email, twelfth_group, career_interest, created_at, updated_at
        FROM students WHERE id = %s
        """,
        (int(g.user["sub"]),),
    )
    if not student:
        return jsonify({"error": "Student account not found."}), 404
    student["role"] = "student"
    return jsonify({"user": student})


@auth_bp.post("/api/admin/login")
def admin_login():
    data = request.get_json(silent=True) or {}
    identifier = (data.get("username") or data.get("email") or "").strip()
    password = data.get("password") or ""

    if not identifier or not password:
        return jsonify({"error": "Username/email and password are required."}), 400

    admin = query_one(
        """
        SELECT id, username, email, full_name, password_hash
        FROM admins WHERE username = %s OR email = %s
        """,
        (identifier, identifier.lower()),
    )
    if not admin or not verify_password(password, admin["password_hash"]):
        return jsonify({"error": "Invalid admin credentials."}), 401

    token = create_token(admin["id"], "admin", admin["email"], admin["full_name"])
    return jsonify({
        "token": token,
        "user": {
            "id": admin["id"],
            "username": admin["username"],
            "email": admin["email"],
            "name": admin["full_name"],
            "role": "admin",
        },
    })


@auth_bp.get("/api/admin/me")
@admin_required
def admin_me():
    admin = query_one(
        "SELECT id, username, email, full_name, created_at FROM admins WHERE id = %s",
        (int(g.user["sub"]),),
    )
    if not admin:
        return jsonify({"error": "Admin account not found."}), 404
    admin["name"] = admin["full_name"]
    admin["role"] = "admin"
    return jsonify({"user": admin})

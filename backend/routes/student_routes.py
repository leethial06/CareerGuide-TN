import re
from flask import Blueprint, request, jsonify, g
from pymysql.err import IntegrityError
from db import query_all, query_one, execute
from auth import hash_password, admin_required, auth_required

student_bp = Blueprint("students", __name__)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@student_bp.get("/api/students")
@admin_required
def list_students():
    search = (request.args.get("search") or "").strip()
    group = (request.args.get("group") or "").strip()

    sql = """
        SELECT s.id, s.name, s.email, s.twelfth_group, s.career_interest,
               s.created_at, s.updated_at,
               COUNT(DISTINCT r.session_id) AS recommendation_runs
        FROM students s
        LEFT JOIN recommendations r ON r.student_id = s.id
        WHERE 1=1
    """
    params = []
    if search:
        like = f"%{search}%"
        sql += " AND (s.name LIKE %s OR s.email LIKE %s OR s.career_interest LIKE %s)"
        params.extend([like, like, like])
    if group:
        sql += " AND s.twelfth_group = %s"
        params.append(group)

    sql += " GROUP BY s.id ORDER BY s.created_at DESC"
    rows = query_all(sql, params)
    return jsonify({"students": rows, "count": len(rows)})


@student_bp.get("/api/students/<int:student_id>")
@auth_required(roles=["admin", "student"])
def get_student(student_id: int):
    if g.user["role"] == "student" and int(g.user["sub"]) != student_id:
        return jsonify({"error": "Forbidden."}), 403

    student = query_one(
        """
        SELECT id, name, email, twelfth_group, career_interest, created_at, updated_at
        FROM students WHERE id = %s
        """,
        (student_id,),
    )
    if not student:
        return jsonify({"error": "Student not found."}), 404
    return jsonify({"student": student})


@student_bp.post("/api/students")
@admin_required
def create_student():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or "Student@123"
    twelfth_group = (data.get("twelfth_group") or "").strip()
    career_interest = (data.get("career_interest") or "").strip()

    if len(name) < 2:
        return jsonify({"error": "Name must be at least 2 characters."}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"error": "Please provide a valid email address."}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400
    if not twelfth_group or not career_interest:
        return jsonify({"error": "12th group and career interest are required."}), 400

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
        return jsonify({"error": "A student with this email already exists."}), 409

    student = query_one(
        "SELECT id, name, email, twelfth_group, career_interest, created_at FROM students WHERE id = %s",
        (student_id,),
    )
    return jsonify({"student": student, "message": "Student added successfully."}), 201


@student_bp.put("/api/students/<int:student_id>")
@auth_required(roles=["admin", "student"])
def update_student(student_id: int):
    if g.user["role"] == "student" and int(g.user["sub"]) != student_id:
        return jsonify({"error": "Forbidden."}), 403

    existing = query_one("SELECT id FROM students WHERE id = %s", (student_id,))
    if not existing:
        return jsonify({"error": "Student not found."}), 404

    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    twelfth_group = (data.get("twelfth_group") or "").strip()
    career_interest = (data.get("career_interest") or "").strip()
    password = data.get("password") or ""

    if len(name) < 2:
        return jsonify({"error": "Name must be at least 2 characters."}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"error": "Please provide a valid email address."}), 400
    if not twelfth_group or not career_interest:
        return jsonify({"error": "12th group and career interest are required."}), 400

    try:
        if password:
            if len(password) < 6:
                return jsonify({"error": "Password must be at least 6 characters."}), 400
            execute(
                """
                UPDATE students
                SET name=%s, email=%s, password_hash=%s, twelfth_group=%s, career_interest=%s
                WHERE id=%s
                """,
                (name, email, hash_password(password), twelfth_group, career_interest, student_id),
            )
        else:
            execute(
                """
                UPDATE students
                SET name=%s, email=%s, twelfth_group=%s, career_interest=%s
                WHERE id=%s
                """,
                (name, email, twelfth_group, career_interest, student_id),
            )
    except IntegrityError:
        return jsonify({"error": "Another student already uses that email."}), 409

    updated = query_one(
        """
        SELECT id, name, email, twelfth_group, career_interest, created_at, updated_at
        FROM students WHERE id = %s
        """,
        (student_id,),
    )
    return jsonify({"student": updated, "message": "Student updated successfully."})


@student_bp.delete("/api/students/<int:student_id>")
@admin_required
def delete_student(student_id: int):
    _, rowcount = execute("DELETE FROM students WHERE id = %s", (student_id,))
    if rowcount == 0:
        return jsonify({"error": "Student not found."}), 404
    return jsonify({"message": "Student deleted successfully."})

import re
import uuid
from flask import Blueprint, request, jsonify, g
from db import query_all, query_one, get_connection
from auth import get_optional_user, student_required, admin_required
from recommender import recommend_courses

rec_bp = Blueprint("recommendations", __name__)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@rec_bp.post("/api/recommendations")
def generate_recommendations():
    data = request.get_json(silent=True) or {}
    user = get_optional_user()

    student_id = None
    if user and user.get("role") == "student":
        student_id = int(user["sub"])

    name = (data.get("name") or (user.get("name") if user else "") or "").strip()
    email = (data.get("email") or (user.get("email") if user else "") or "").strip().lower()
    twelfth_group = (data.get("twelfth_group") or "").strip()
    career_interest = (data.get("career_interest") or "").strip()

    if len(name) < 2:
        return jsonify({"error": "Please enter your full name."}), 400
    if not EMAIL_RE.match(email):
        return jsonify({"error": "Please enter a valid email address."}), 400
    if not twelfth_group:
        return jsonify({"error": "Please select your 12th standard group."}), 400
    if not career_interest:
        return jsonify({"error": "Please select your career interest."}), 400

    courses = query_all("SELECT * FROM courses ORDER BY name ASC")
    matches = recommend_courses(courses, twelfth_group, career_interest, limit=8)

    if not matches:
        return jsonify({
            "error": "No matching courses found for the selected group. Please ask admin to add courses for this stream."
        }), 404

    session_id = str(uuid.uuid4())
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            if student_id:
                cur.execute(
                    "UPDATE students SET twelfth_group=%s, career_interest=%s WHERE id=%s",
                    (twelfth_group, career_interest, student_id),
                )
            for item in matches:
                cur.execute(
                    """
                    INSERT INTO recommendations
                      (session_id, student_id, student_name, student_email, course_id,
                       twelfth_group, career_interest, match_score, reason)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        session_id, student_id, name, email, item["id"],
                        twelfth_group, career_interest, item["match_score"], item["reason"],
                    ),
                )
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

    return jsonify({
        "session_id": session_id,
        "student": {
            "name": name,
            "email": email,
            "twelfth_group": twelfth_group,
            "career_interest": career_interest,
        },
        "saved_to_account": bool(student_id),
        "recommendations": matches,
        "count": len(matches),
    }), 201


@rec_bp.get("/api/recommendations/history")
@student_required
def student_history():
    student_id = int(g.user["sub"])
    rows = query_all(
        """
        SELECT r.id, r.session_id, r.twelfth_group, r.career_interest,
               r.match_score, r.reason, r.created_at,
               c.id AS course_id, c.name AS course_name, c.code AS course_code,
               c.category, c.duration, c.avg_salary, c.career_opportunities,
               c.top_tn_colleges
        FROM recommendations r
        JOIN courses c ON c.id = r.course_id
        WHERE r.student_id = %s
        ORDER BY r.created_at DESC, r.match_score DESC
        """,
        (student_id,),
    )

    sessions = {}
    for row in rows:
        sid = row["session_id"]
        if sid not in sessions:
            sessions[sid] = {
                "session_id": sid,
                "twelfth_group": row["twelfth_group"],
                "career_interest": row["career_interest"],
                "created_at": row["created_at"],
                "courses": [],
            }
        sessions[sid]["courses"].append(row)

    return jsonify({"history": list(sessions.values()), "total_recommendations": len(rows)})


@rec_bp.get("/api/recommendations/session/<string:session_id>")
def get_session_results(session_id: str):
    rows = query_all(
        """
        SELECT r.session_id, r.student_name, r.student_email, r.twelfth_group,
               r.career_interest, r.match_score, r.reason, r.created_at,
               c.id, c.name, c.code, c.category, c.degree_type, c.duration,
               c.eligible_groups, c.interests, c.avg_salary, c.career_opportunities,
               c.top_tn_colleges, c.description
        FROM recommendations r
        JOIN courses c ON c.id = r.course_id
        WHERE r.session_id = %s
        ORDER BY r.match_score DESC, c.name ASC
        """,
        (session_id,),
    )
    if not rows:
        return jsonify({"error": "Recommendation session not found."}), 404

    first = rows[0]
    return jsonify({
        "session_id": session_id,
        "student": {
            "name": first["student_name"],
            "email": first["student_email"],
            "twelfth_group": first["twelfth_group"],
            "career_interest": first["career_interest"],
        },
        "created_at": first["created_at"],
        "recommendations": rows,
    })


@rec_bp.get("/api/recommendations")
@admin_required
def list_all_recommendations():
    rows = query_all(
        """
        SELECT r.id, r.session_id, r.student_id, r.student_name, r.student_email,
               r.twelfth_group, r.career_interest, r.match_score, r.reason, r.created_at,
               c.name AS course_name, c.code AS course_code, c.category
        FROM recommendations r
        JOIN courses c ON c.id = r.course_id
        ORDER BY r.created_at DESC, r.match_score DESC
        LIMIT 200
        """
    )
    return jsonify({"recommendations": rows, "count": len(rows)})

from flask import Blueprint, request, jsonify
from pymysql.err import IntegrityError
from db import query_all, query_one, execute
from auth import admin_required

course_bp = Blueprint("courses", __name__)


@course_bp.get("/api/courses")
def list_courses():
    search = (request.args.get("search") or "").strip()
    category = (request.args.get("category") or "").strip()
    group = (request.args.get("group") or "").strip()
    duration = (request.args.get("duration") or "").strip()

    sql = "SELECT * FROM courses WHERE 1=1"
    params = []

    if search:
        like = f"%{search}%"
        sql += """
            AND (name LIKE %s OR code LIKE %s OR career_opportunities LIKE %s
                 OR interests LIKE %s OR description LIKE %s OR top_tn_colleges LIKE %s)
        """
        params.extend([like, like, like, like, like, like])
    if category:
        sql += " AND category = %s"
        params.append(category)
    if group:
        sql += " AND eligible_groups LIKE %s"
        params.append(f"%{group}%")
    if duration:
        sql += " AND duration = %s"
        params.append(duration)

    sql += " ORDER BY category ASC, name ASC"
    rows = query_all(sql, params)
    return jsonify({"courses": rows, "count": len(rows)})


@course_bp.get("/api/courses/meta")
def courses_meta():
    cats = query_all("SELECT DISTINCT category FROM courses ORDER BY category ASC")
    durs = query_all("SELECT DISTINCT duration FROM courses ORDER BY duration ASC")
    return jsonify({
        "categories": [r["category"] for r in cats],
        "durations": [r["duration"] for r in durs],
    })


@course_bp.get("/api/courses/<int:course_id>")
def get_course(course_id: int):
    course = query_one("SELECT * FROM courses WHERE id = %s", (course_id,))
    if not course:
        return jsonify({"error": "Course not found."}), 404
    return jsonify({"course": course})


def _validate_course(data):
    fields = {
        "name": (data.get("name") or "").strip(),
        "code": (data.get("code") or "").strip().upper(),
        "category": (data.get("category") or "").strip(),
        "degree_type": (data.get("degree_type") or "Undergraduate").strip(),
        "duration": (data.get("duration") or "").strip(),
        "eligible_groups": (data.get("eligible_groups") or "").strip(),
        "interests": (data.get("interests") or "").strip(),
        "avg_salary": (data.get("avg_salary") or "₹3 - 8 LPA").strip(),
        "career_opportunities": (data.get("career_opportunities") or "").strip(),
        "top_tn_colleges": (data.get("top_tn_colleges") or "").strip(),
        "description": (data.get("description") or "").strip(),
    }
    required = ["name", "code", "category", "duration", "eligible_groups", "interests", "career_opportunities", "description"]
    missing = [k for k in required if not fields[k]]
    if missing:
        return None, f"Missing required fields: {', '.join(missing)}"
    return fields, None


@course_bp.post("/api/courses")
@admin_required
def create_course():
    data = request.get_json(silent=True) or {}
    fields, err = _validate_course(data)
    if err:
        return jsonify({"error": err}), 400

    try:
        course_id, _ = execute(
            """
            INSERT INTO courses
              (name, code, category, degree_type, duration, eligible_groups, interests,
               avg_salary, career_opportunities, top_tn_colleges, description)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                fields["name"], fields["code"], fields["category"], fields["degree_type"],
                fields["duration"], fields["eligible_groups"], fields["interests"],
                fields["avg_salary"], fields["career_opportunities"],
                fields["top_tn_colleges"], fields["description"],
            ),
        )
    except IntegrityError:
        return jsonify({"error": f"Course code '{fields['code']}' already exists."}), 409

    course = query_one("SELECT * FROM courses WHERE id = %s", (course_id,))
    return jsonify({"course": course, "message": "Course created successfully."}), 201


@course_bp.put("/api/courses/<int:course_id>")
@admin_required
def update_course(course_id: int):
    existing = query_one("SELECT id FROM courses WHERE id = %s", (course_id,))
    if not existing:
        return jsonify({"error": "Course not found."}), 404

    data = request.get_json(silent=True) or {}
    fields, err = _validate_course(data)
    if err:
        return jsonify({"error": err}), 400

    try:
        execute(
            """
            UPDATE courses
            SET name=%s, code=%s, category=%s, degree_type=%s, duration=%s,
                eligible_groups=%s, interests=%s, avg_salary=%s,
                career_opportunities=%s, top_tn_colleges=%s, description=%s
            WHERE id=%s
            """,
            (
                fields["name"], fields["code"], fields["category"], fields["degree_type"],
                fields["duration"], fields["eligible_groups"], fields["interests"],
                fields["avg_salary"], fields["career_opportunities"],
                fields["top_tn_colleges"], fields["description"], course_id,
            ),
        )
    except IntegrityError:
        return jsonify({"error": f"Course code '{fields['code']}' already exists."}), 409

    course = query_one("SELECT * FROM courses WHERE id = %s", (course_id,))
    return jsonify({"course": course, "message": "Course updated successfully."})


@course_bp.delete("/api/courses/<int:course_id>")
@admin_required
def delete_course(course_id: int):
    _, rowcount = execute("DELETE FROM courses WHERE id = %s", (course_id,))
    if rowcount == 0:
        return jsonify({"error": "Course not found."}), 404
    return jsonify({"message": "Course deleted successfully."})

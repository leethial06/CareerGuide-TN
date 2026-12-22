from flask import Blueprint, jsonify
from db import query_one, query_all
from auth import admin_required

admin_bp = Blueprint("admin", __name__)


@admin_bp.get("/api/admin/stats")
@admin_required
def dashboard_stats():
    total_students = query_one("SELECT COUNT(*) AS cnt FROM students")["cnt"]
    total_courses = query_one("SELECT COUNT(*) AS cnt FROM courses")["cnt"]
    total_sessions = query_one("SELECT COUNT(DISTINCT session_id) AS cnt FROM recommendations")["cnt"]
    avg_match_row = query_one("SELECT ROUND(AVG(match_score), 1) AS avg_score FROM recommendations")
    avg_match = float(avg_match_row["avg_score"]) if avg_match_row and avg_match_row["avg_score"] is not None else 0.0

    group_breakdown = query_all(
        """
        SELECT twelfth_group, COUNT(*) AS count
        FROM students
        GROUP BY twelfth_group
        ORDER BY count DESC
        """
    )
    category_breakdown = query_all(
        """
        SELECT category, COUNT(*) AS count
        FROM courses
        GROUP BY category
        ORDER BY count DESC
        """
    )
    top_courses = query_all(
        """
        SELECT c.name, c.code, COUNT(r.id) AS rec_count, ROUND(AVG(r.match_score), 1) AS avg_score
        FROM recommendations r
        JOIN courses c ON c.id = r.course_id
        GROUP BY c.id, c.name, c.code
        ORDER BY rec_count DESC, avg_score DESC
        LIMIT 5
        """
    )
    return jsonify({
        "total_students": total_students,
        "total_courses": total_courses,
        "total_recommendation_runs": total_sessions,
        "average_match_score": avg_match,
        "group_breakdown": group_breakdown,
        "category_breakdown": category_breakdown,
        "top_recommended_courses": top_courses,
    })


@admin_bp.get("/api/public/stats")
def public_stats():
    total_courses = query_one("SELECT COUNT(*) AS cnt FROM courses")["cnt"]
    total_categories = query_one("SELECT COUNT(DISTINCT category) AS cnt FROM courses")["cnt"]
    total_students = query_one("SELECT COUNT(*) AS cnt FROM students")["cnt"]
    total_runs = query_one("SELECT COUNT(DISTINCT session_id) AS cnt FROM recommendations")["cnt"]
    return jsonify({
        "total_courses": total_courses,
        "total_categories": total_categories,
        "total_students": total_students,
        "total_recommendation_runs": total_runs,
    })

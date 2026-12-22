"""End-to-end API & MySQL verification script for CareerGuide TN."""
import os
import sys
import uuid

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from app import create_app


def run():
    app = create_app()
    client = app.test_client()

    # 1. Health check (verifies MySQL connection)
    r = client.get("/api/health")
    assert r.status_code == 200 and r.get_json()["status"] == "ok", f"Health failed: {r.data}"
    print("[PASS] /api/health ->", r.get_json())

    # 2. Public stats & courses
    r = client.get("/api/public/stats")
    assert r.status_code == 200 and r.get_json()["total_courses"] >= 20, f"Stats failed: {r.data}"
    print("[PASS] /api/public/stats ->", r.get_json())

    r = client.get("/api/courses?search=Computer&group=Bio-Maths")
    assert r.status_code == 200 and r.get_json()["count"] >= 1, f"Course filter failed: {r.data}"
    print(f"[PASS] /api/courses filter -> {r.get_json()['count']} matches")

    # 3. Student register + login + /me
    suffix = uuid.uuid4().hex[:6]
    test_email = f"smoke_{suffix}@example.com"
    r = client.post("/api/auth/register", json={
        "name": "Test Student",
        "email": test_email,
        "password": "Password123",
        "twelfth_group": "Bio-Maths",
        "career_interest": "AI & Data Science",
    })
    assert r.status_code == 201, f"Register failed: {r.data}"
    student_token = r.get_json()["token"]
    student_id = r.get_json()["user"]["id"]
    print(f"[PASS] Student registered (id={student_id})")

    r = client.post("/api/auth/login", json={"email": test_email, "password": "Password123"})
    assert r.status_code == 200, f"Login failed: {r.data}"
    print("[PASS] Student login succeeded")

    # 4. Generate recommendations & check history
    s_headers = {"Authorization": f"Bearer {student_token}"}
    r = client.post("/api/recommendations", headers=s_headers, json={
        "name": "Test Student",
        "email": test_email,
        "twelfth_group": "Bio-Maths",
        "career_interest": "AI & Data Science",
    })
    assert r.status_code == 201 and r.get_json()["saved_to_account"] is True, f"Rec failed: {r.data}"
    top = r.get_json()["recommendations"][0]
    print(f"[PASS] Recommendations generated -> top: {top['name']} ({top['match_score']}%)")

    r = client.get("/api/recommendations/history", headers=s_headers)
    assert r.status_code == 200 and len(r.get_json()["history"]) >= 1, f"History failed: {r.data}"
    print("[PASS] Student history retrieved")

    # 5. Admin login + stats + course CRUD + student CRUD
    admin_user = os.getenv("ADMIN_USERNAME", "admin")
    admin_pass = os.getenv("ADMIN_PASSWORD", "Admin@12345")
    r = client.post("/api/admin/login", json={"username": admin_user, "password": admin_pass})
    assert r.status_code == 200, f"Admin login failed: {r.data}"
    admin_token = r.get_json()["token"]
    a_headers = {"Authorization": f"Bearer {admin_token}"}
    print("[PASS] Admin login succeeded")

    r = client.get("/api/admin/stats", headers=a_headers)
    assert r.status_code == 200, f"Admin stats failed: {r.data}"
    print("[PASS] /api/admin/stats ->", {k: v for k, v in r.get_json().items() if k.startswith(("total_", "average_"))})

    # Course CRUD
    test_code = f"TST-{suffix.upper()}"
    r = client.post("/api/courses", headers=a_headers, json={
        "name": "B.Sc. Smoke Test Course",
        "code": test_code,
        "category": "Science",
        "duration": "3 Years",
        "eligible_groups": "Bio-Maths",
        "interests": "Research & Innovation",
        "career_opportunities": "Researcher",
        "description": "Temporary verification course.",
    })
    assert r.status_code == 201, f"Create course failed: {r.data}"
    cid = r.get_json()["course"]["id"]
    r = client.put(f"/api/courses/{cid}", headers=a_headers, json={
        "name": "B.Sc. Smoke Test Course Updated",
        "code": test_code,
        "category": "Science",
        "duration": "3 Years",
        "eligible_groups": "Bio-Maths",
        "interests": "Research & Innovation",
        "career_opportunities": "Senior Researcher",
        "description": "Updated temporary course.",
    })
    assert r.status_code == 200, f"Update course failed: {r.data}"
    r = client.delete(f"/api/courses/{cid}", headers=a_headers)
    assert r.status_code == 200, f"Delete course failed: {r.data}"
    print("[PASS] Course CRUD (POST/PUT/DELETE)")

    # Student update & cleanup
    r = client.put(f"/api/students/{student_id}", headers=a_headers, json={
        "name": "Test Student Updated",
        "email": test_email,
        "twelfth_group": "Computer Science-Maths",
        "career_interest": "Technology & Software",
    })
    assert r.status_code == 200, f"Update student failed: {r.data}"
    r = client.delete(f"/api/students/{student_id}", headers=a_headers)
    assert r.status_code == 200, f"Delete student failed: {r.data}"
    print("[PASS] Student CRUD & cleanup complete")
    print("\nALL API AND DATABASE TESTS PASSED!")


if __name__ == "__main__":
    run()

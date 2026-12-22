from flask import Flask, jsonify
from flask_cors import CORS
from pymysql.err import MySQLError
from config import Config
from db import query_one
from routes.auth_routes import auth_bp
from routes.student_routes import student_bp
from routes.course_routes import course_bp
from routes.rec_routes import rec_bp
from routes.admin_routes import admin_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(
        app,
        resources={r"/api/*": {"origins": Config.CORS_ORIGINS}},
        allow_headers=["Content-Type", "Authorization"],
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    )

    app.register_blueprint(auth_bp)
    app.register_blueprint(student_bp)
    app.register_blueprint(course_bp)
    app.register_blueprint(rec_bp)
    app.register_blueprint(admin_bp)

    @app.get("/api/health")
    def health():
        try:
            row = query_one("SELECT 1 AS ok, DATABASE() AS db")
            return jsonify({"status": "ok", "database": row["db"]})
        except Exception as exc:
            return jsonify({"status": "error", "error": str(exc)}), 500

    @app.errorhandler(404)
    def not_found(_err):
        return jsonify({"error": "API endpoint not found."}), 404

    @app.errorhandler(405)
    def method_not_allowed(_err):
        return jsonify({"error": "Method not allowed."}), 405

    @app.errorhandler(MySQLError)
    def db_error(err):
        return jsonify({"error": f"Database error: {err}"}), 500

    @app.errorhandler(Exception)
    def internal_error(err):
        return jsonify({"error": f"Internal server error: {str(err)}"}), 500

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=Config.PORT, debug=True)

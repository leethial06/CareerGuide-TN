"""Initialize MySQL schema, sample courses, and default admin account securely."""
import os
import pymysql
from dotenv import load_dotenv
from auth import hash_password

load_dotenv()

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMA_PATH = os.path.join(ROOT_DIR, "database", "schema.sql")
SEED_PATH = os.path.join(ROOT_DIR, "database", "seed.sql")


def run_sql_file(cursor, path):
    with open(path, "r", encoding="utf-8") as f:
        raw = f.read()
    # Split statements safely (no semicolons inside sample strings)
    statements = []
    for chunk in raw.split(";"):
        lines = [ln for ln in chunk.splitlines() if not ln.strip().startswith("--")]
        stmt = "\n".join(lines).strip()
        if stmt:
            statements.append(stmt)
    for stmt in statements:
        cursor.execute(stmt)


def main():
    conn = pymysql.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        charset="utf8mb4",
        autocommit=True,
    )
    try:
        with conn.cursor() as cur:
            run_sql_file(cur, SCHEMA_PATH)
            print("Schema applied.")
            run_sql_file(cur, SEED_PATH)
            print("Sample courses seeded.")

            db_name = os.getenv("DB_NAME", "careerguide_tn")
            cur.execute(f"USE `{db_name}`")

            username = os.getenv("ADMIN_USERNAME", "admin")
            email = os.getenv("ADMIN_EMAIL", "admin@careerguidetn.in")
            password = os.getenv("ADMIN_PASSWORD", "Admin@12345")
            full_name = os.getenv("ADMIN_FULL_NAME", "CareerGuide TN Admin")
            pw_hash = hash_password(password)

            cur.execute(
                """
                INSERT INTO admins (username, email, full_name, password_hash)
                VALUES (%s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE
                  email = VALUES(email),
                  full_name = VALUES(full_name),
                  password_hash = VALUES(password_hash)
                """,
                (username, email, full_name, pw_hash),
            )
            print(f"Admin account ready: username='{username}' / email='{email}'")

            cur.execute("SELECT COUNT(*) FROM courses")
            print(f"Total courses in DB: {cur.fetchone()[0]}")
    finally:
        conn.close()


if __name__ == "__main__":
    main()

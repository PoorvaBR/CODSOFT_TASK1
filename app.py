from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
from psycopg2.extras import RealDictCursor
import os

app = Flask(__name__)
CORS(app)


def get_connection():
    database_url = os.environ.get("DATABASE_URL")

    if not database_url:
        raise RuntimeError("DATABASE_URL environment variable is not configured")

    return psycopg2.connect(
        database_url,
        sslmode="require"
    )


# Get all tasks
@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    conn = get_connection()

    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("""
                SELECT id, title, completed
                FROM public.tasks
                ORDER BY id ASC
            """)

            tasks = cur.fetchall()

        return jsonify([dict(task) for task in tasks])

    finally:
        conn.close()


# Add a task
@app.route("/api/tasks", methods=["POST"])
def add_task():
    data = request.get_json()

    if not data or not data.get("title", "").strip():
        return jsonify({"error": "Task title is required"}), 400

    conn = get_connection()

    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("""
                INSERT INTO public.tasks (title, completed)
                VALUES (%s, FALSE)
                RETURNING id, title, completed
            """, (data["title"].strip(),))

            new_task = dict(cur.fetchone())

        conn.commit()
        return jsonify(new_task), 201

    finally:
        conn.close()


# Update a task
@app.route("/api/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    data = request.get_json()

    if not data:
        return jsonify({"error": "Update data is required"}), 400

    updates = []

    if "title" in data:
        title = data["title"].strip()

        if not title:
            return jsonify({"error": "Task title cannot be empty"}), 400

        updates.append(("title", title))

    if "completed" in data:
        updates.append(("completed", data["completed"]))

    conn = get_connection()

    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:

            if not updates:
                cur.execute("""
                    SELECT id, title, completed
                    FROM public.tasks
                    WHERE id = %s
                """, (task_id,))

            else:
                fields = ", ".join(
                    f"{field} = %s" for field, value in updates
                )
                values = [value for field, value in updates]

                cur.execute(f"""
                    UPDATE public.tasks
                    SET {fields}
                    WHERE id = %s
                    RETURNING id, title, completed
                """, (*values, task_id))

            task = cur.fetchone()

        if task is None:
            return jsonify({"error": "Task not found"}), 404

        conn.commit()
        return jsonify(dict(task))

    finally:
        conn.close()


# Delete a task
@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    conn = get_connection()

    try:
        with conn.cursor() as cur:
            cur.execute("""
                DELETE FROM public.tasks
                WHERE id = %s
                RETURNING id
            """, (task_id,))

            deleted_task = cur.fetchone()

        if deleted_task is None:
            return jsonify({"error": "Task not found"}), 404

        conn.commit()

        return jsonify({
            "message": "Task deleted successfully"
        })

    finally:
        conn.close()


if __name__ == "__main__":
    app.run(debug=True, port=5000)

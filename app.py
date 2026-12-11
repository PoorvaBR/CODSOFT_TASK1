from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

FILE_NAME = "tasks.json"


def load_tasks():
    if os.path.exists(FILE_NAME):
        try:
            with open(FILE_NAME, "r") as file:
                data = json.load(file)

            tasks = []

            for index, item in enumerate(data, start=1):
                title = item.get("title") or item.get("name")

                if title:
                    tasks.append({
                        "id": item.get("id", index),
                        "title": title,
                        "completed": item.get("completed", False)
                    })

            save_tasks(tasks)
            return tasks

        except (json.JSONDecodeError, OSError):
            return []

    return []


def save_tasks(tasks):
    with open(FILE_NAME, "w") as file:
        json.dump(tasks, file, indent=4)


# Get all tasks
@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    return jsonify(load_tasks())


# Add a task
@app.route("/api/tasks", methods=["POST"])
def add_task():
    data = request.get_json()

    if not data or not data.get("title", "").strip():
        return jsonify({"error": "Task title is required"}), 400

    tasks = load_tasks()

    new_task = {
        "id": max([task["id"] for task in tasks], default=0) + 1,
        "title": data["title"].strip(),
        "completed": False
    }

    tasks.append(new_task)
    save_tasks(tasks)

    return jsonify(new_task), 201


# Update task completion
@app.route("/api/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    tasks = load_tasks()
    data = request.get_json()

    for task in tasks:
        if task["id"] == task_id:

            if "title" in data:
                title = data["title"].strip()

                if not title:
                    return jsonify({"error": "Task title cannot be empty"}), 400

                task["title"] = title

            if "completed" in data:
                task["completed"] = data["completed"]

            save_tasks(tasks)
            return jsonify(task)

    return jsonify({"error": "Task not found"}), 404
# Delete a task
@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    tasks = load_tasks()
    updated_tasks = [
        task for task in tasks if task["id"] != task_id
    ]

    if len(tasks) == len(updated_tasks):
        return jsonify({"error": "Task not found"}), 404

    save_tasks(updated_tasks)

    return jsonify({"message": "Task deleted successfully"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
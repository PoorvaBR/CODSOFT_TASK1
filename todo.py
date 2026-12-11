import json
import os

FILE_NAME = "tasks.json"

# Load tasks from JSON file
def load_tasks():
    if os.path.exists(FILE_NAME):
        try:
            with open(FILE_NAME, "r") as file:
                return json.load(file)
        except (json.JSONDecodeError, OSError):
            print("Could not load saved tasks. Starting with an empty list.")

    return []


# Save tasks to JSON file
def save_tasks():
    with open(FILE_NAME, "w") as file:
        json.dump(tasks, file, indent=4)

tasks = load_tasks()
# Display Menu
def show_menu():
    print("\n========== TO-DO LIST APPLICATION ==========")
    print("1. Add Task")
    print("2. View Tasks")
    print("3. Update Task")
    print("4. Delete Task")
    print("5. Mark Task as Completed")
    print("6. Exit")
    print("============================================")


# Add New Task
def add_task():
    task = input("Enter your task: ").strip()

    if not task:
        print("Task cannot be empty!")
    else:
        tasks.append({
            "name": task,
            "completed": False
        })

        save_tasks()
        print("Task added successfully!")
        


# View All Tasks
def view_tasks():
    if not tasks:
        print("No tasks available!")
        return

    print("\n========== YOUR TASKS ==========")

    for index, task in enumerate(tasks, start=1):
        status = "Completed" if task["completed"] else "Pending"
        print(f"{index}. {task['name']} - {status}")

    print("================================")


# Update Existing Task
def update_task():
    view_tasks()

    if not tasks:
        return

    try:
        task_no = int(input("Enter task number to update: "))

        if 1 <= task_no <= len(tasks):
            new_name = input("Enter the updated task: ").strip()

            if new_name:
                tasks[task_no - 1]["name"] = new_name
                save_tasks()
                print("Task updated successfully!")
            else:
                print("Task name cannot be empty!")

        else:
            print("Invalid task number!")

    except ValueError:
        print("Please enter a valid number!")


# Delete Task
def delete_task():
    view_tasks()

    if not tasks:
        return

    try:
        task_no = int(input("Enter task number to delete: "))

        if 1 <= task_no <= len(tasks):
            removed_task = tasks.pop(task_no - 1)
            save_tasks()
            print(f"Task '{removed_task['name']}' deleted successfully!")

        else:
            print("Invalid task number!")

    except ValueError:
        print("Please enter a valid number!")


# Mark Task as Completed
def complete_task():
    view_tasks()

    if not tasks:
        return

    try:
        task_no = int(input("Enter task number to complete: "))

        if 1 <= task_no <= len(tasks):
            tasks[task_no - 1]["completed"] = True
            print("Task marked as completed!")

        else:
            print("Invalid task number!")

    except ValueError:
        print("Please enter a valid number!")


# Main Application
while True:

    show_menu()

    choice = input("Enter your choice (1-6): ")

    if choice == "1":
        add_task()

    elif choice == "2":
        view_tasks()

    elif choice == "3":
        update_task()

    elif choice == "4":
        delete_task()

    elif choice == "5":
        complete_task()

    elif choice == "6":
        print("Thank you for using To-Do List!")
        break

    else:
        print("Invalid choice! Please enter a number between 1 and 6.")
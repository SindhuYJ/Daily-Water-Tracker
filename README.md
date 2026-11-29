💧 Daily Water Intake Tracker

A simple web-based application that helps users track their daily water intake and monitor their hydration progress.

Features

- Track daily water consumption.
- Add water intake in 250 ml, 500 ml, and 750 ml amounts.
- Set a daily water intake goal.
- View daily progress with a progress bar.
- View water intake history.
- Weekly hydration report and summary.
- Store records using SQLite.
- Run the application using Docker.
- Persistent database storage using Docker volume mounting.

Technologies Used

- HTML
- CSS
- JavaScript
- Python
- Flask
- SQLite
- Docker
- Git and GitHub

How to Run the Project

1. Clone the repository:
   "git clone https://github.com/SindhuYJ/Daily-Water-Tracker.git"

2. Open the project folder.

3. Install dependencies:
   "pip install -r requirements.txt"

4. Run the application:
   "python app.py"

5. Open your browser and visit:
   "http://localhost:5000"

Docker Setup

Build the Docker image:

"docker build -t water-tracker ."

Run the container with persistent database storage:

"docker run -d -p 5000:5000 --name water-tracker-app -v "${PWD}/data:/app/data" water-tracker"

Project Purpose

This project was developed as a beginner-friendly DevOps mini project to understand web application development, containerization, database storage, and version control.

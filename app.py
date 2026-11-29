from flask import Flask, render_template, request, jsonify
import sqlite3
import os
from datetime import date

app = Flask(__name__)
DB_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)), 
    "data",
    "database.db"
)

def create_database():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    connection = sqlite3.connect(DB_PATH)

    connection.execute("""
        CREATE TABLE IF NOT EXISTS water_intake (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            amount INTEGER,
            date TEXT
        )
    """)

    connection.close()

@app.route("/")
def home():
    connection = sqlite3.connect(DB_PATH)

    result = connection.execute(
        "SELECT SUM(amount) FROM water_intake WHERE date = ?",
        (str(date.today()),)
    ).fetchone()

    history = connection.execute("""
        SELECT date, SUM(amount)
        FROM water_intake
        GROUP BY date
        ORDER BY date DESC
        LIMIT 7
    """).fetchall()
    weekly_total = sum(day[1] for day in history)
    days_count = len(history)
    if days_count > 0:
        daily_average = round(weekly_total / days_count)
    else:
        daily_average = 0
    best_day = None
    if history:
        best_day = max(history, key=lambda day: day[1]) 

    connection.close()

    water_consumed = result[0] or 0

    return render_template(
        "index.html",
        water_consumed=water_consumed,
        history=history,
        weekly_total=weekly_total,
        daily_average=daily_average,
        best_day=best_day
    )

@app.route("/add-water", methods=["POST"])
def add_water():
    data = request.get_json()
    amount = data["amount"]

    connection = sqlite3.connect(DB_PATH)

    connection.execute(
        "INSERT INTO water_intake (amount, date) VALUES (?, ?)",
        (amount, str(date.today()))
    )

    connection.commit()
    connection.close()

    return jsonify({"message": "Water intake saved!"})

if __name__ == "__main__":
    create_database()
    app.run(host="0.0.0.0",port=5000, debug=False)
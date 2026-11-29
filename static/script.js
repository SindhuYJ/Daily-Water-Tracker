let dailyGoal = Number(localStorage.getItem("dailyGoal")) || 2000;

let waterConsumed = Number(
    document.body.dataset.waterConsumed || 0
);

function setGoal() {
    let litres = Number(document.getElementById("goalInput").value);

    if (!Number.isFinite(litres) || litres < 2) {
        alert("Please set a goal of at least 2 litres.");
        return;
    }

    if (litres > 10) {
        alert("Please enter a goal of 10 litres or less.");
        return;
    }

    dailyGoal = litres * 1000;

    localStorage.setItem("dailyGoal", dailyGoal);

    document.getElementById("goalMessage").innerText =
        "Your daily goal is now " + litres + " litres! 💧";

    updateTracker();
}

async function addWater(amount) {
    try {
        const response = await fetch("/add-water", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ amount: amount })
        });

        if (!response.ok) {
            alert("Unable to save water intake!");
            return;
        }

        waterConsumed += amount;
        updateTracker();

    } catch (error) {
        alert("Error connecting to Flask!");
    }
}

function updateTracker() {
    let remaining = Math.max(0, dailyGoal - waterConsumed);

    let percentage = Math.min(
        100,
        (waterConsumed / dailyGoal) * 100
    );

    document.getElementById("consumed").innerText =
        waterConsumed + " ml";

    document.getElementById("remaining").innerText =
        remaining + " ml";

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("percentage").innerText =
        Math.round(percentage) + "%";

    let message = document.getElementById("message");

    if (waterConsumed >= dailyGoal) {
        message.classList.add("goal-completed");
        message.classList.add("celebrate");
        setTimeout(() => {
            message.classList.remove("celebrate");
        }, 700);
        message.innerText =
            "🏆 Congratulations, Hydration Champion! " +
            "You've completed your daily water goal. " +
            "Listen to your body and stay comfortable! 💙";

    } else if (waterConsumed >= 2000) {
        message.classList.remove("goal completed");
        message.innerText =
            "🎉 Amazing! You've reached 2 litres! " +
            "Keep listening to your body's thirst signals.";

    } else if (waterConsumed >= 1000) {
        message.innerText =
            "🌊 You're halfway through your 2-litre hydration milestone! " +
            "Keep taking comfortable sips throughout the day.";

    } else {
        message.innerText =
            "💧 Your hydration journey is underway! " +
            "Take a refreshing water break and keep going!";
    }
}

document.getElementById("goalInput").value =
    (dailyGoal / 1000).toString();

updateTracker();
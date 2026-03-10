let workouts = [];
let totalDuration = 0;
let totalCalories = 0;

function addWorkout() {
    let type = document.getElementById("workoutType").value;
    let duration = Number(document.getElementById("duration").value);
    let calories = Number(document.getElementById("calories").value);

    if (type === "" || duration === 0 || calories === 0) {
        alert("Please fill all fields");
        return;
    }

    workouts.push({ type, duration, calories });

    totalDuration += duration;
    totalCalories += calories;

    let li = document.createElement("li");
    li.textContent = `${type} - ${duration} mins - ${calories} kcal`;
    document.getElementById("workoutList").appendChild(li);

    document.getElementById("totalWorkouts").textContent = workouts.length;
    document.getElementById("totalDuration").textContent = totalDuration;
    document.getElementById("totalCalories").textContent = totalCalories;

    document.getElementById("workoutType").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("calories").value = "";
}

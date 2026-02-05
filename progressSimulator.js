const skillData = {
  javascript: {
    name: "JavaScript",
    levels: {
      beginner: 80,
      intermediate: 200,
      jobReady: 400,
      expert: 800
    }
  },
  css: {
    name: "CSS",
    levels: {
      beginner: 60,
      intermediate: 150,
      jobReady: 300,
      expert: 600
    }
  },
  python: {
    name: "Python",
    levels: {
      beginner: 70,
      intermediate: 180,
      jobReady: 350,
      expert: 700
    }
  }
};

document.getElementById("simulate").addEventListener("click", function () {
  const skillKey = document.getElementById("skill").value;
  const hours = Number(document.getElementById("hours").value);
  const days = Number(document.getElementById("days").value);
  const weeks = Number(document.getElementById("weeks").value);

  const result = document.getElementById("result");
  const resultText = document.getElementById("resultText");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  // 🔴 BASIC VALIDATION
  if (!skillKey || hours <= 0 || days <= 0 || weeks <= 0) {
    resultText.innerHTML =
      "<p>Please select a skill and fill all fields correctly.</p>";
    result.classList.add("show");
    progressFill.style.width = "0%";
    progressText.textContent = "";
    return;
  }

  // 🔴 DAYS LIMIT VALIDATION
  if (days > 7) {
    resultText.innerHTML =
      "<p>Days per week cannot be more than 7.</p>";
    result.classList.add("show");
    progressFill.style.width = "0%";
    progressText.textContent = "";
    return;
  }

  // ✅ CALCULATION
  const totalHours = hours * days * weeks;
  const levels = skillData[skillKey].levels;

  let levelReached = "Beginner";
  let percent = 0;
  let nextTarget = levels.beginner;

  if (totalHours >= levels.expert) {
    levelReached = "Expert";
    percent = 100;
  } else if (totalHours >= levels.jobReady) {
    levelReached = "Job-ready";
    nextTarget = levels.expert;
    percent = Math.round((totalHours / nextTarget) * 100);
  } else if (totalHours >= levels.intermediate) {
    levelReached = "Intermediate";
    nextTarget = levels.jobReady;
    percent = Math.round((totalHours / nextTarget) * 100);
  } else {
    levelReached = "Beginner";
    nextTarget = levels.intermediate;
    percent = Math.round((totalHours / nextTarget) * 100);
  }

  // ✅ UPDATE UI
  progressFill.style.width = percent + "%";
  progressText.textContent = `${percent}% progress towards ${levelReached}`;

  resultText.innerHTML = `
    <p><strong>Total Study Hours:</strong> ${totalHours}</p>
    <p><strong>Level Reached:</strong> ${levelReached}</p>
    <p>This is an estimated simulation, not a guarantee.</p>
  `;

  result.classList.add("show");
});


const daysInput = document.getElementById("days");
const daysError = document.getElementById("daysError");

daysInput.addEventListener("input", function () {
  if (Number(this.value) > 7) {
    daysError.style.display = "block";
  } else {
    daysError.style.display = "none";
  }
});

const hoursInput = document.getElementById("hours");
const hoursError = document.getElementById("hoursError");

hoursInput.addEventListener("input", function () {
  if (Number(this.value) > 24) {
    hoursError.style.display = "block";
  } else {
    hoursError.style.display = "none";
  }
});
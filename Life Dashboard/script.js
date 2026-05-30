// ======================
// CLOCK
// ======================

function updateClock() {
    const now = new Date();
    document.getElementById("clock").innerHTML =
        now.toLocaleString();
}

setInterval(updateClock, 1000);
updateClock();


// ======================
// TASK MANAGER
// ======================

window.onload = function () {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task);
    });

    renderCalendar();
};

function addTask() {

    let taskInput =
        document.getElementById("taskInput");

    let task = taskInput.value;

    if (task === "") return;

    createTask(task);

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    taskInput.value = "";
}

function createTask(taskText) {

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button onclick="deleteTask(this)">❌</button>
    `;

    document
        .getElementById("taskList")
        .appendChild(li);
}

function deleteTask(button) {

    let li = button.parentElement;

    let taskText =
        li.firstChild.textContent.trim();

    li.remove();

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks =
        tasks.filter(task => task !== taskText);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}


// ======================
// CALENDAR
// ======================

let currentDate = new Date();

function renderCalendar() {

    const calendar =
        document.getElementById("calendar");

    const monthYear =
        document.getElementById("monthYear");

    if (!calendar || !monthYear) return;

    calendar.innerHTML = "";

    const year =
        currentDate.getFullYear();

    const month =
        currentDate.getMonth();

    monthYear.textContent =
        currentDate.toLocaleString(
            "default",
            {
                month: "long",
                year: "numeric"
            }
        );

    const firstDay =
        new Date(year, month, 1).getDay();

    const daysInMonth =
        new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {

        const empty =
            document.createElement("div");

        calendar.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {

        const dateBox =
            document.createElement("div");

        dateBox.classList.add("day");

        const today = new Date();

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dateBox.classList.add("today");
        }

        const key =
            `${year}-${month}-${day}`;

        if (localStorage.getItem(key)) {
            dateBox.classList.add("event");
        }

        dateBox.textContent = day;

        dateBox.addEventListener(
            "click",
            function () {

                let eventText =
                    prompt(
                        "Enter event for this date:"
                    );

                if (eventText) {

                    localStorage.setItem(
                        key,
                        eventText
                    );

                    dateBox.classList.add(
                        "event"
                    );
                }
            }
        );

        calendar.appendChild(dateBox);
    }
}


// ======================
// MONTH NAVIGATION
// ======================

document
.getElementById("prevMonth")
.addEventListener("click", function () {

    currentDate.setMonth(
        currentDate.getMonth() - 1
    );

    renderCalendar();
});

document
.getElementById("nextMonth")
.addEventListener("click", function () {

    currentDate.setMonth(
        currentDate.getMonth() + 1
    );

    renderCalendar();
});

const quotes = [
    "Success is the sum of small efforts repeated daily.",
    "Dream big. Start small. Act now.",
    "Your future is created by what you do today.",
    "Discipline beats motivation.",
    "Every day is a fresh start.",
    "Stay focused and never give up.",
    "Small progress is still progress.",
    "Work hard in silence, let success make the noise.",
    "Believe in yourself and all that you are.",
    "Consistency is the key to success."
];

const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

document.getElementById("quote").innerText =
    randomQuote;

function saveFocus(){

    let focus =
    document.getElementById("focusInput").value;

    localStorage.setItem(
        "dailyFocus",
        focus
    );

    document.getElementById(
        "focusText"
    ).innerText = focus;

    // Update Welcome Card

    const focusDisplay =
    document.getElementById(
        "focusDisplay"
    );

    if(focusDisplay){
        focusDisplay.innerText = focus;
    }
}

let savedFocus =
localStorage.getItem("dailyFocus");

if(savedFocus){

    document.getElementById(
        "focusText"
    ).innerText = savedFocus;

    const focusDisplay =
    document.getElementById(
        "focusDisplay"
    );

    if(focusDisplay){
        focusDisplay.innerText =
        savedFocus;
    }
}
let time = 1500;
let timerInterval;

function updateTimer(){

    let minutes =
    Math.floor(time / 60);

    let seconds =
    time % 60;

    document.getElementById(
        "timer"
    ).innerText =
    `${minutes}:${
        seconds < 10
        ? "0"+seconds
        : seconds
    }`;
}

function startTimer(){

    timerInterval =
    setInterval(function(){

        if(time > 0){

            time--;

            updateTimer();
        }
        else{

            clearInterval(
                timerInterval
            );

            alert(
                "🎉 Focus session completed!"
            );
        }

    },1000);
}

function pauseTimer(){

    clearInterval(timerInterval);
}

function resetTimer(){

    clearInterval(timerInterval);

    time = 1500;

    updateTimer();
}

updateTimer();

function saveMood(mood){

    localStorage.setItem(
        "mood",
        mood
    );

    document.getElementById(
        "todayMood"
    ).innerText =
    "Today's Mood: " + mood;
}

let mood =
localStorage.getItem("mood");

if(mood){

    document.getElementById(
        "todayMood"
    ).innerText =
    "Today's Mood: " + mood;
}

document
.getElementById("themeBtn")
.addEventListener("click", function(){

    document.body.classList.toggle(
        "dark-mode"
    );
});

let totalExpense =
Number(
    localStorage.getItem(
        "totalExpense"
    )
) || 0;

document.getElementById(
    "expenseTotal"
).innerText =
totalExpense;

function addExpense(){

    let amount =
    Number(
        document.getElementById(
            "expenseAmount"
        ).value
    );

    totalExpense += amount;

    localStorage.setItem(
        "totalExpense",
        totalExpense
    );

    document.getElementById(
        "expenseTotal"
    ).innerText =
    totalExpense;

    document.getElementById(
        "expenseAmount"
    ).value = "";
}

// ======================
// WELCOME CARD
// ======================

// ======================
// ANIMATED WELCOME
// ======================

const hour = new Date().getHours();

let greeting = "";

if(hour < 12){
    greeting = "🌞 Good Morning, Sandhya!";
}
else if(hour < 18){
    greeting = "☀️ Good Afternoon, Sandhya!";
}
else{
    greeting = "🌙 Good Evening, Sandhya!";
}

let index = 0;

function typeGreeting(){

    const element =
    document.getElementById(
        "welcomeMessage"
    );

    if(!element) return;

    element.innerHTML =
    greeting.substring(0,index);

    index++;

    if(index <= greeting.length){
        setTimeout(
            typeGreeting,
            80
        );
    }
}

typeGreeting();

document.getElementById(
    "currentDate"
).innerText =
new Date().toDateString();




// ======================
// THEME SWITCHER
// ======================

function setTheme(theme){

    document.body.classList.remove(
        "sage",
        "ocean",
        "pink",
        "dark"
    );

    document.body.classList.add(
        theme
    );

    localStorage.setItem(
        "theme",
        theme
    );
}

const savedTheme =
localStorage.getItem(
    "theme"
);

if(savedTheme){

    document.body.classList.add(
        savedTheme
    );
}
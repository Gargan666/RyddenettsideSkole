import { fetchDay } from "/app.js";
import { fetchTask, fetchTaskById, fetchDailyTask, fetchWeeklyTask, fetchManualTask, fetchDoneTask } from "/app.js";

const calendarList = document.getElementById("calendar-list");
const days = await fetchDay();

async function getWeekDayDate(weekNumber, dayNumber, year) {
    const firstDayOfYear = new Date(year, 0, 1);
    const daysOffset = (weekNumber - 1) * 7 + (dayNumber - firstDayOfYear.getDay());
    const date = new Date(firstDayOfYear.setDate(firstDayOfYear.getDate() + daysOffset));
    return date;
}

async function createWeek(weekNumber, curWeek) {
    const week = document.createElement("div");
    week.id = `week-${weekNumber}`;
    week.classList.add("calendar-week");
    if (curWeek) {
        week.id = "current-week";
    }

    const weekHeader = document.createElement("h2");
    weekHeader.textContent = `Week ${weekNumber}`;

    const weekDayList = document.createElement("ul");
    weekDayList.classList.add("calendar-week-day-list");

    calendarList.appendChild(week);
    week.appendChild(weekHeader);
    week.appendChild(weekDayList);

    for (var i of days) {
        const date = await getWeekDayDate(weekNumber, i.id, new Date().getFullYear());
        const day = document.createElement("li");
        day.classList.add("calendar-day");
        day.textContent = i.name + " " + date.toLocaleDateString();
        weekDayList.appendChild(day);
    }
}

const backview = 2;
const forwardview = 2;

async function createCalendar() {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + 4 - (date.getDay() || 7));

    const yearStart = new Date(date.getFullYear(), 0, 1);
    const weekNumber = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);

    for (let i = weekNumber - backview; i <= weekNumber + forwardview; i++) {
        let curWeek;
        if (i === weekNumber) {
            curWeek = true;
        } else {
            curWeek = false;
        }
        await createWeek(i, curWeek);
    }
    document.getElementById("current-week").scrollIntoView({
        behavior: "instant",
        block: "nearest",
        inline: "center"
    });

}
createCalendar()
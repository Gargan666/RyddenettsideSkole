import { fetchTask, fetchTaskById, fetchDailyTask, fetchWeeklyTask, fetchDoneTask, fetchManualTask } from "/app.js";
import { postTask, postDailyTask, postWeeklyTask, postManualTask } from "/app.js";
import { removeTask, removeDailyTask, removeWeeklyTask, removeManualTask } from "/app.js";

// ------------------- helpers --------------------- //

async function update() {
tasktypeList();
};

async function removeChildren(parent) {
    while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
    }
};

// ---------------- frontend ------------------- //

// tasktype
const submitTask = document.getElementById("task-submit");
submitTask.addEventListener("submit", async event => {
    event.preventDefault();
    console.log("it tried. succeeded? not sure.");

const name = document.getElementById("name");
const description = document.getElementById("description");
const difficulty = document.getElementById("difficulty");
const avgDur = document.getElementById("avgDur");
const color = document.getElementById("color");

    if (!name.value || !difficulty.value) {
        console.log("missing needed fields");
        return
    }
    console.log(name.value, description.value, difficulty.value, avgDur.value, color.value)

    postTask(name.value, description.value, difficulty.value, avgDur.value, color.value);
    update();
});

async function tasktypeList() {
    const ul = document.getElementById("tasktypeList");
    const tasklist = await fetchTask();

    if (ul.childElementCount) {
        console.log("clearing list");
        removeChildren(ul);
    }
    for (var i in tasklist) { // tasktypeList item definition
        const li = document.createElement("li");
        li.id += `tasklistId${i}`;

        const btn = document.createElement("button");
        btn.textContent = tasklist[i].name;

        const menu = document.createElement("div");

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", async event => {
            removeTask(tasklist[i].id)
            tasktypeList()
        });

        ul.appendChild(li);
        li.appendChild(btn);
        li.appendChild(removeBtn);
    }

}; tasktypeList();

const refreshButton = document.getElementById("tasktypeListRefresh")
refreshButton.addEventListener("click", async event => {
    tasktypeList()
});


// daily task
const submitTaskDaily = document.getElementById("dailyTask-submit");
submitTaskDaily.addEventListener("submit", async event => {
    event.preventDefault();
    console.log("it tried. succeeded? not sure.");

const taskId = document.getElementById("dailyTaskType");

    if (!taskId.value) {
        console.log("missing needed fields");
        return
    }
    console.log(taskId.value)

    postDailyTask(taskId.value);
    update();
});

async function dailyTaskList() {
    const ul = document.getElementById("dailyTaskList");
    const tasklist = await fetchDailyTask();

    if (ul.childElementCount) {
        console.log("clearing list");
        removeChildren(ul);
    }
    for (var i in tasklist) { // tasktypeList item definition
        const li = document.createElement("li");
        li.id += `tasklistId${i}`;

        const btn = document.createElement("button");
        const taskType = await fetchTaskById(tasklist[i].taskId);
        btn.textContent = taskType.name;

        const menu = document.createElement("div");

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", async event => {
            removeDailyTask(tasklist[i].id)
            dailyTaskList()
        });

        ul.appendChild(li);
        li.appendChild(btn);
        li.appendChild(removeBtn);
    }

}; dailyTaskList();

const refreshButtonDaily = document.getElementById("dailyTaskListRefresh")
refreshButtonDaily.addEventListener("click", async event => {
    dailyTaskList()
});

// weekly task


// manual task
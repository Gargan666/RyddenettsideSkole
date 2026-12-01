// ----------------- backend comms ----------------- //

// ---- fetch ---- //

async function fetchTables() {
console.log("get tables:");
const response = await fetch("/api/get/tables");
const object = await response.json();
return object;
};

// tasks + related
async function fetchTask() {
console.log("get tasks:");
const response = await fetch("/api/get/task");
const object = await response.json();
return object;
};

async function fetchTaskById(id) {
console.log("get task by ID:");
const response = await fetch(`/api/get/task/${id}`);
const object = await response.json();
return object;
};

async function fetchWeeklyTask() {
console.log("get weekly tasks:");
const response = await fetch("/api/get/weeklyTask");
const object = await response.json();
return object;
};

async function fetchDailyTask() {
console.log("get daily tasks:");
const response = await fetch("/api/get/dailyTask");
const object = await response.json();
return object;
};

async function fetchManualTask() {
console.log("get manual tasks:");
const response = await fetch("/api/get/manualTask");
const object = await response.json();
return object;
};

async function fetchDoneTask() {
console.log("get done tasks:");
const response = await fetch("/api/get/doneTask");
const object = await response.json();
return object;
};

async function fetchDay() {
console.log("get days:");
const response = await fetch("/api/get/day");
const object = await response.json();
return object;
};

// users + related
async function fetchUser() {
console.log("get users:");
const response = await fetch("/api/get/user");
const object = await response.json();
return object;
};

// ---- add ---- //

// tasks + related
async function postTask(name,description,difficulty,avgDur,color) {
console.log("adding new task..");

try {
    const response = await fetch("/api/post/task", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            description,
            difficulty,
            avgDur,
            color
        })
    })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log("Task added successfully:", data);
        return data;

    } catch (error) {
        console.error("Failed to add task:", error);
        throw error;
    }
};

async function postDailyTask(taskId) {
console.log("adding new daily task..");

try {
    const response = await fetch("/api/post/dailyTask", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            taskId
        })
    })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log("Task added successfully:", data);
        return data;

    } catch (error) {
        console.error("Failed to add task:", error);
        throw error;
    }
};

async function postWeeklyTask(taskId, dayId) {
console.log("adding new weekly task..");

try {
    const response = await fetch("/api/post/weeklyTask", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            taskId,
            dayId
        })
    })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log("Task added successfully:", data);
        return data;

    } catch (error) {
        console.error("Failed to add task:", error);
        throw error;
    }
};

async function postManualTask(description,date,taskId) {
console.log("adding new manual task..");

try {
    const response = await fetch("/api/post/manualTask", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            description,
            date,
            taskId
        })
    })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log("Task added successfully:", data);
        return data;

    } catch (error) {
        console.error("Failed to add task:", error);
        throw error;
    }
};

async function postDoneTask(duration,date,taskId,userId) {
console.log("adding new done task..");

try {
    const response = await fetch("/api/post/doneTask", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            duration,
            date,
            taskId,
            userId
        })
    })

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log("Task added successfully:", data);
        return data;

    } catch (error) {
        console.error("Failed to add task:", error);
        throw error;
    }
};


// users + related
async function postUser(username, password, email) {
console.log("adding new user..");

try {
    const response = await fetch("/api/post/user", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password,
            email
        })
    })
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status}`);
        }

        console.log("User added successfully:", data);
        return data;

    } catch (error) {
        console.error("Failed to add user:", error);
        throw error;
    }
};

// ---- update ---- //



// ---- remove ---- //

// tasks + related
async function removeTask(id) {
    console.log("removing task..")

    try {
        const response = await fetch(`/api/remove/task/${id}`, {method: "DELETE"})
    } catch (error) {
        console.error("Failed to remove task:", error);
        throw error;
    }
};

async function removeDailyTask(id) {
    console.log("removing daily task..")

    try {
        const response = await fetch(`/api/remove/dailyTask/${id}`, {method: "DELETE"})
    } catch (error) {
        console.error("Failed to remove daily task:", error);
        throw error;
    }
};

async function removeWeeklyTask(id) {
    console.log("removing weekly task..")

    try {
        const response = await fetch(`/api/remove/weeklyTask/${id}`, {method: "DELETE"})
    } catch (error) {
        console.error("Failed to remove weekly task:", error);
        throw error;
    }
};

async function removeManualTask(id) {
    console.log("removing manual task..")

    try {
        const response = await fetch(`/api/remove/manualTask/${id}`, {method: "DELETE"})
    } catch (error) {
        console.error("Failed to remove manual task:", error);
        throw error;
    }
};

async function removeDoneTask(id) {
    console.log("removing done task..")

    try {
        const response = await fetch(`/api/remove/doneTask/${id}`, {method: "DELETE"})
    } catch (error) {
        console.error("Failed to remove done task:", error);
        throw error;
    }
};



// misc

async function login(username, password) {
    const response = await fetch("/api/login", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error);
    }

    return data;
}

async function fetchProfile() {
    try {
        const response = await fetch("/api/profile", {
            method: "GET",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Not authenticated");
        }

        return await response.json();

    } catch (error) {
        console.error("Error fetching profile:", error);
    }
}

// fetch exports
export {
    fetchTables,
    fetchTask,
    fetchTaskById,
    fetchWeeklyTask,
    fetchDailyTask,
    fetchManualTask,
    fetchDoneTask,
    fetchUser,
    fetchDay
};

// add exports
export {
    postTask,
    postUser,
    postDailyTask,
    postWeeklyTask,
    postManualTask,
    postDoneTask
}

// update exports
export {
}

// remove exports
export {
    removeTask,
    removeDailyTask,
    removeWeeklyTask,
    removeManualTask,
    removeDoneTask
}

// misc exports
export {
    login,
    fetchProfile
}
const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");

dotenv.config();
const session = require("express-session");

const app = express();
const PORT = 3000;

const db = new Database("Database.db")
db.pragma("foreign_keys = ON");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        secure: false, // set to true when using HTTPS
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 // set final number to desired session duration in hours
    }
}));

// ----------------- GET ----------------- //

// get users
app.get("/api/get/user", (req, res) => {
    const user = db.prepare(`
        SELECT id, username, email, profilePicture FROM user ORDER BY id
        `).all();
    res.json(user);
});


// get tasks, task types and related tables
app.get("/api/get/task", (req, res) => {
    const task = db.prepare(`
        SELECT * FROM task ORDER BY id
        `).all();
    res.json(task);
});
app.get("/api/get/task/:id", (req, res) => {
    const task = db.prepare(`
        SELECT * FROM task WHERE id = ?
        `).get(req.params.id);
    res.json(task);
});

app.get("/api/get/weeklyTask", (req, res) => {
    const weeklyTask = db.prepare(`
        SELECT * FROM weeklyTask 
        `).all();
    res.json(weeklyTask);
});

app.get("/api/get/dailyTask", (req, res) => {
    const dailyTask = db.prepare(`
        SELECT * FROM dailyTask 
        `).all();
    res.json(dailyTask);
});

app.get("/api/get/manualTask", (req, res) => {
    const manualTask = db.prepare(`
        SELECT * FROM manualTask 
        `).all();
    res.json(manualTask);
});

app.get("/api/get/doneTask", (req, res) => {
    const doneTask = db.prepare(`
        SELECT * FROM doneTask
        `).all();
    res.json(doneTask);
});

app.get("/api/get/day", (req, res) => {
    const day = db.prepare(`
        SELECT * FROM day
        `).all();
    res.json(day);
});


// ----------------- POST ----------------- //

// add

app.post("/api/post/task", (req, res) => {
    const {name,description,difficulty,avgDur,color} = req.body

    if (!name || !difficulty) {
        return res.status(400).json({
            error: "missing non-null column"
        })
    }

    try {

        const result = db.prepare(`
        INSERT INTO task (name,description,difficulty,avgDur,color) VALUES (?,?,?,?,?)    
        `).run(name,description,difficulty,avgDur,color)

        const resultCheck = db.prepare(`
            SELECT * FROM task WHERE id = ?
        `).get(result.lastInsertRowid)

        res.status(201).json(resultCheck)

    } catch (error) {
        res.status(400).json({error: error.message})
    }

});

app.post("/api/post/dailyTask", (req, res) => {
    const {taskId} = req.body

    if (!taskId) {
        return res.status(400).json({
            error: "missing non-null column"
        })
    }

    try {

        const result = db.prepare(`
        INSERT INTO dailyTask (taskId) VALUES (?)
        `).run(taskId)

        const resultCheck = db.prepare(`
            SELECT * FROM dailyTask WHERE id = ?
        `).get(result.lastInsertRowid)

        res.status(201).json(resultCheck)

    } catch (error) {
        res.status(400).json({error: error.message})
    }

});

app.post("/api/post/weeklyTask", (req, res) => {
    const {taskId, dayId} = req.body

    if (!taskId || !dayId) {
        return res.status(400).json({
            error: "missing non-null column"
        })
    }

    try {

        const result = db.prepare(`
        INSERT INTO weeklyTask (taskId, dayId) VALUES (?, ?)
        `).run(taskId, dayId)

        const resultCheck = db.prepare(`
            SELECT * FROM weeklyTask WHERE id = ?
        `).get(result.lastInsertRowid)

        res.status(201).json(resultCheck)

    } catch (error) {
        res.status(400).json({error: error.message})
    }

});

app.post("/api/post/manualTask", (req, res) => {
    const {description,date,taskId} = req.body

    if (!date || !taskId) {
        return res.status(400).json({
            error: "missing non-null column"
        })
    }

    try {

        const result = db.prepare(`
        INSERT INTO manualTask (description, date, taskId) VALUES (?, ?, ?)
        `).run(description, date, taskId)

        const resultCheck = db.prepare(`
            SELECT * FROM manualTask WHERE id = ?
        `).get(result.lastInsertRowid)

        res.status(201).json(resultCheck)

    } catch (error) {
        res.status(400).json({error: error.message})
    }

});


app.post("/api/post/doneTask", (req, res) => {
    const {duration,date,taskId,userId} = req.body

    if (!date || !taskId) {
        return res.status(400).json({
            error: "missing non-null column"
        })
    }

    try {

        const result = db.prepare(`
        INSERT INTO doneTask (duration, date, taskId, userId) VALUES (?, ?, ?, ?)
        `).run(duration, date, taskId, userId)

        const resultCheck = db.prepare(`
            SELECT * FROM doneTask WHERE id = ?
        `).get(result.lastInsertRowid)

        res.status(201).json(resultCheck)

    } catch (error) {
        res.status(400).json({error: error.message})
    }

});

// add user

app.post("/api/post/user", async (req, res) => {
    const {username,password,email} = req.body

    if (!username || !password) {
        return res.status(400).json({
            error: "missing non-null column"
        })
    }

    const hashedpassword = await bcrypt.hash(password, 12);

    try {

        const result = db.prepare(`
        INSERT INTO user (username, password, email) VALUES (?,?,?)    
        `).run(username, hashedpassword, email)

        const resultCheck = db.prepare(`
            SELECT * FROM user WHERE id = ?
        `).get(result.lastInsertRowid);

        res.status(201).json(resultCheck)

    } catch (error) {
        res.status(400).json({error: error.message})
    }

});

// update

app.post("/api/update/task", (req, res) => {

});

// remove

// remove tasks, task types and related tables
app.delete("/api/remove/task/:id", (req, res) => {
    const id = req.params.id;

      try {
    const result = db.prepare(
      `DELETE FROM task WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Row not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: "Could not delete row" });
  }
});

app.delete("/api/remove/weeklyTask/:id", (req, res) => {
    const id = req.params.id;

      try {
    const result = db.prepare(
      `DELETE FROM weeklyTask WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Row not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: "Could not delete row" });
  }
});

app.delete("/api/remove/dailyTask/:id", (req, res) => {
    const id = req.params.id;

      try {
    const result = db.prepare(
      `DELETE FROM dailyTask WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Row not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: "Could not delete row" });
  }
});

app.delete("/api/remove/manualTask/:id", (req, res) => {
    const id = req.params.id;

      try {
    const result = db.prepare(
      `DELETE FROM manualTask WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Row not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: "Could not delete row" });
  }
});

app.delete("/api/remove/doneTask/:id", (req, res) => {
    const id = req.params.id;

      try {
    const result = db.prepare(
      `DELETE FROM doneTask WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Row not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: "Could not delete row" });
  }
});

// remove user
app.delete("/api/remove/user/:id", (req, res) => {
    const id = req.params.id;

      try {
    const result = db.prepare(
      `DELETE FROM user WHERE id = ?`).run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Row not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ error: "Could not delete row" });
  }
});

// --------------- login ----------------- //

async function comparePassword(input, hash) {
    try {
        return await bcrypt.compare(input, hash)
    } catch (error) {
        console.log("something went wrong");
        return;
    }
}

async function isGmail(username) {
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return gmailRegex.test(username);
}

app.post("/api/login", async (req, res) => {
    try {
        const { username, password, email } = req.body;
        const isMail = await isGmail(username);

        const user = isMail 
            ? db.prepare("SELECT * FROM user WHERE email = ?").get(username)
            : db.prepare("SELECT * FROM user WHERE username = ?").get(username);

        if (!user) {
            return res.status(401).json({
                error: "Invalid mail or password"
            });
        }

        const valid = await comparePassword(
            password,
            user.password
        );

        if (!valid) {
            return res.status(401).json({
                error: "Invalid mail or password"
            });
        }

        req.session.userId = user.id;
        req.session.username = user.username;

        return res.status(200).json({
            success: true,
            mail: user.email
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
});

app.get("/api/profile", (req, res) => {

    if (!req.session.userId) {
        return res.status(401).json({
            error: "Not authenticated"
        });
    }

    res.json({
        userId: req.session.userId,
        username: req.session.username
    });
});

// ----------------- INIT ----------------- //

app.listen(PORT, () => {
    console.log(`Ryddenettside kjører på http://localhost:${PORT}`);
});
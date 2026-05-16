require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* Home Route */

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

/* Get All Projects */

app.get("/api/projects", (req, res) => {

  const sql = "SELECT * FROM projects";

  db.query(sql, (err, result) => {

    if (err) {

      console.log(err);

      res.status(500).json({
        message: "Database Error"
      });

    } else {

      res.json(result);

    }

  });

});

/* Add Project */

app.post("/api/projects", (req, res) => {

  const {
    title,
    description,
    technologies,
    github
  } = req.body;

  const sql =
    "INSERT INTO projects(title, description, technologies, github) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [title, description, technologies, github],

    (err, result) => {

      if (err) {

        console.log(err);

        res.status(500).json({
          message: "Insert Failed"
        });

      } else {

        res.json({
          message: "Project Added Successfully"
        });

      }

    }
  );

});

/* Start Server */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
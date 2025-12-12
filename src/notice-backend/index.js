const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "nidw"
});

//get all the notices
app.get("/notices", (req, res) => {
    db.query("SELECT * FROM notices WHERE notice_type = 'notice' ORDER BY posted_on DESC", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});


//get all the tenders
app.get("/tenders", (req, res) => {
    db.query("SELECT * FROM notices WHERE notice_type = 'tender' ORDER BY posted_on DESC", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});


//get all the circulars
app.get("/circulars", (req, res) => {
    db.query("SELECT * FROM notices WHERE notice_type = 'circular' ORDER BY posted_on DESC", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

//get all recruitment notices
app.get("/recruitments", (req, res) => {
    db.query("SELECT * FROM notices WHERE notice_type = 'recruitment' ORDER BY posted_on DESC", (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));

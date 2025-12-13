const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");
const multer = require("multer");

const app = express();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage: storage });

app.post("/add-notice", upload.single("pdf"), (req, res) => {
    const { title, description, notice_type } = req.body;
    const pdf_file = req.file ? req.file.filename : null;

    const sql = "INSERT INTO notices (title, description, notice_type, pdf_file) VALUES (?, ?, ?, ?)";
    db.query(sql, [title, description, notice_type, pdf_file], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Notice added successfully!" });
    });
});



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

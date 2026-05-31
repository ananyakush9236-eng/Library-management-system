const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const db = require("./database/db");

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

 app.listen(8000, () => {
    console.log("Server running on port 8000");
});
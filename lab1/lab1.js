const express = require("express");
const app = express();
const { connectDB } = require("./db");
const routes = require('./routes');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

connectDB();

app.use('/', routes);

app.listen(3002, () => {
    console.log("Server running on port 3002");
});


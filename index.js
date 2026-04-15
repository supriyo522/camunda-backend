const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const startRoute = require("./routes/startRoute");
const taskRoute = require("./routes/taskRoute");
const completeRoute = require("./routes/completeRoute");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Use routes
app.use("/", startRoute);
app.use("/", taskRoute);
app.use("/", completeRoute);

app.listen(3000, () => console.log("Server running on port 3000"));
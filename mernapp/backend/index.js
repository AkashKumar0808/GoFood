const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
let port = process.env.PORT || 5002;
const mongoDB = require("./db");
port = 5002


app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With,Content-Type, Accept",
  );
  next();
});
app.use(cors());

mongoDB();
app.get("/", (req, res) => {
  res.send("Hello World!");
});

const logger = (req, res, next) => {
  console.log("Middleware executed");
  next();
};

const print = (req, res, next) => {
  console.log("Print middleware executed");
  next();
};


app.use(logger);

app.use(express.json());
app.use("/api", require("./Routes/CreateUser"));
app.use("/apis", print, require("./Routes/DisplayData"));
app.use("/api", require("./Routes/OrderData"));
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

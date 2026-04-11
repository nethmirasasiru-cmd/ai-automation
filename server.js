const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Routes
const orderRoutes = require("./routes/orderRoutes");
const chatRoutes = require("./routes/chatRoutes");
const userRoutes = require("./routes/userRoutes");
const automationRoutes = require("./routes/automationRoutes");

app.use("/", orderRoutes);
app.use("/", chatRoutes);
app.use("/", userRoutes);
app.use("/", automationRoutes);

// DB
mongoose.connect("mongodb://127.0.0.1:27017/ai-automation")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

app.listen(3000, () => console.log("Server running 🚀"));
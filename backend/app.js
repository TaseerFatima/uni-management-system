const express = require("express");
const cors = require("cors")
const connectDB = require("./config/db");
const User = require("./models/user");
const Course = require("./models/Course");
const authRoutes = require("./routes/authRoutes");
const googleAuth = require("./routes/googleAuth");
const passport = require("passport");
const session = require("express-session");
const courseRoutes = require("./routes/courses");
const userRoutes = require("./routes/user");
require("dotenv").config();


const app = express();
connectDB();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({ secret: "secretkey", resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());
app.use("/auth", authRoutes);
app.use("/auth", googleAuth);

app.use("/courses", courseRoutes);
app.use("/users", userRoutes);


app.get("/test", async (req, res) => {
  try {
    const teacher = new User({ name: "Johni", email: "john1@example.com", role: "teacher" });
    await teacher.save();

    const course = new Course({ title: "Math 1011", description: "Basics Math", teacher: teacher._id });
    await course.save();

    res.json({ teacher, course });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
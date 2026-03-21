require("dotenv").config();

const express = require("express");
const cors = require("cors");

const emailRoutes = require("./routes/emailRoutes");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api", emailRoutes);
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Smart Email Prioritizer Backend Running");
});

// Mock Emails for Testing UI
app.get("/api/emails/mock", (req, res) => {
    res.json([
        { _id: "1", sender: "boss@company.com", subject: "URGENT: Project Deadline Update", snippet: "The deadline for the project has been moved up to tomorrow.", priority: "Urgent", date: new Date() },
        { _id: "2", sender: "newsletter@tech.com", subject: "Weekly Tech Trends", snippet: "Here are the top 10 trends you need to know this week.", priority: "Later", date: new Date() },
        { _id: "3", sender: "hr@company.com", subject: "Meeting Invitation", snippet: "You are invited to a meeting regarding the new office policy.", priority: "Important", date: new Date() }
    ]);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Using Client ID starting with: ${process.env.CLIENT_ID ? process.env.CLIENT_ID.substring(0, 15) : 'MISSING'}`);
});

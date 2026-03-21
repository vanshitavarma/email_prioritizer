const express = require("express");
const router = express.Router();
const { google } = require("googleapis");

const { oauth2Client, getAuthUrl } = require("../services/gmailService");
const Email = require("../models/emailModel");
const classifyPriority = require("../services/priorityService");

router.get("/google", (req, res) => {
    const url = getAuthUrl();
    res.redirect(url);
});

router.get("/google/callback", async (req, res) => {
    try {
        const code = req.query.code;

        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);

        const gmail = google.gmail({ version: "v1", auth: oauth2Client });

        const response = await gmail.users.messages.list({
            userId: "me",
            maxResults: 10
        });

        const messages = response.data.messages || [];

        for (const msg of messages) {
            const message = await gmail.users.messages.get({
                userId: "me",
                id: msg.id
            });

            const headers = message.data.payload.headers;

            const subject =
                headers.find(h => h.name === "Subject")?.value || "No Subject";

            const sender =
                headers.find(h => h.name === "From")?.value || "Unknown";

            const snippet = message.data.snippet;

            const priority = classifyPriority(subject);

            await Email.findOneAndUpdate(
                { emailId: msg.id },
                {
                    sender,
                    subject,
                    snippet,
                    priority
                },
                { upsert: true, new: true }
            );
        }

        res.redirect("http://localhost:5173");
    } catch (error) {
        console.error("Error in /google/callback:");
        console.error(error.message);
        if (error.response && error.response.data) {
            console.error(JSON.stringify(error.response.data, null, 2));
        }
        res.status(500).send("Error fetching emails");
    }
});

module.exports = router;
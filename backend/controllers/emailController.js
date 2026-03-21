const Email = require("../models/emailModel");
const classifyPriority = require("../services/priorityService");

// Get all emails
exports.getEmails = async (req, res) => {
    try {
        const emails = await Email.find().sort({ date: -1 });
        res.json(emails);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new email
exports.createEmail = async (req, res) => {
    try {
        const { sender, subject, body } = req.body;

        // classify priority automatically
        const priority = classifyPriority(subject);

        const newEmail = new Email({
            sender,
            subject,
            body,
            priority
        });

        const savedEmail = await newEmail.save();

        res.status(201).json(savedEmail);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
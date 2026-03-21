const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema({
    emailId: {
        type: String,
        required: true,
        unique: true
    },
    sender: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    snippet: {
        type: String
    },
    priority: {
        type: String,
        enum: ["Urgent", "Important", "Later", "Ignore"],
        default: "Later"
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Email", emailSchema);
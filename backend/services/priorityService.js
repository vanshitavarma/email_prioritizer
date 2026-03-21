const classifyPriority = (subject) => {
    if (!subject) return "Later";

    subject = subject.toLowerCase();

    if (subject.includes("urgent") || subject.includes("deadline") || subject.includes("asap")) {
        return "Urgent";
    }

    if (subject.includes("meeting") || subject.includes("interview")) {
        return "Important";
    }

    if (subject.includes("sale") || subject.includes("newsletter")) {
        return "Ignore";
    }

    return "Later";
};

module.exports = classifyPriority;
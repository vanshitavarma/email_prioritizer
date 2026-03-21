const express = require("express");
const router = express.Router();
const emailController = require("../controllers/emailController");

router.get("/emails", emailController.getEmails);
router.post("/emails", emailController.createEmail);

module.exports = router;
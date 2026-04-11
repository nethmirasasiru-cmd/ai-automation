const express = require("express");
const router = express.Router();
const { handleMessage } = require("../controllers/chatController");

router.post("/webhook", handleMessage);

module.exports = router;

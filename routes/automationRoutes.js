const express = require("express");
const router = express.Router();
const Automation = require("../models/Automation");

router.post("/automation", async (req, res) => {
  const rule = new Automation(req.body);
  await rule.save();

  res.json({ message: "Automation added ✅" });
});

router.get("/automation", async (req, res) => {
  const rules = await Automation.find();
  res.json(rules);
});

router.delete("/automation/:id", async (req, res) => {
  await Automation.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted ✅" });
});

module.exports = router;

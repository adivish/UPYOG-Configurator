const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const {
  loadAllConfigs,
  saveAllConfigs
} = require("../services/configService");

// LOAD ALL CONFIG FIELDS
router.post("/load", (req, res) => {
  try {
    console.log("LOAD API HIT");

    const { repoPath } = req.body;

    // ✅ FIXED PATH (VERY IMPORTANT)
    const templatePath = path.join(
      __dirname,
      "../templates/azure-template.json"
    );

    console.log("Template path:", templatePath);

    const template = JSON.parse(
      fs.readFileSync(templatePath, "utf8")
    );

    const data = loadAllConfigs(repoPath, template);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    console.error("ERROR:", err); // ✅ ADD THIS

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

// SAVE ALL UPDATED VALUES
router.post("/save", (req, res) => {
  try {
    const { data } = req.body;

    saveAllConfigs(data);

    res.json({ success: true });

  } catch (err) {
    console.error("ERROR:", err); // ✅ ADD THIS

    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;
``
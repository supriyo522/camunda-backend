const express = require("express");
const axios = require("axios");
const parseBoolean = require("../utils/parseBoolean");

const router = express.Router();
const CAMUNDA_URL = process.env.CAMUNDA_URL || "https://5a01-203-147-90-65.ngrok-free.app/engine-rest";

// Start workflow
router.post("/start", async (req, res) => {
  try {
    const approvedValue = parseBoolean(req.body.approved);

    console.log("Starting leave process with variables:", {
      employee: req.body.employee,
      days: Number(req.body.days),
      approved: approvedValue
    });

    const response = await axios.post(
      `${CAMUNDA_URL}/process-definition/key/leave-process-v2/start`,
      {
        variables: {
          employee: { value: req.body.employee, type: "String" },
          days: { value: Number(req.body.days), type: "Integer" },
          approved: { value: approvedValue, type: "Boolean" }
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("CAMUNDA ERROR:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});

module.exports = router;
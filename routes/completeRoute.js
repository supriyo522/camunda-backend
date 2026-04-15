const express = require("express");
const axios = require("axios");
const parseBoolean = require("../utils/parseBoolean");

const router = express.Router();
const CAMUNDA_URL = process.env.CAMUNDA_URL || "https://5a01-203-147-90-65.ngrok-free.app/engine-rest";

// Complete task
router.post("/complete/:taskId", async (req, res) => {
  try {
    const approvedValue = parseBoolean(req.body.approved);

    await axios.post(
      `${CAMUNDA_URL}/task/${req.params.taskId}/complete`,
      {
        variables: {
          approved: { value: approvedValue, type: "Boolean" }
        }
      }
    );

    res.send("Task completed");
  } catch (err) {
    console.error("ERROR:", err.response?.data || err.message);
    res.status(500).send(err.response?.data || err.message);
  }
});

module.exports = router;
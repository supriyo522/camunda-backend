const express = require("express");
const axios = require("axios");

const router = express.Router();
const CAMUNDA_URL = process.env.CAMUNDA_URL || "http://localhost:8080/engine-rest";

// Get tasks
router.get("/tasks", async (req, res) => {
  try {
    const response = await axios.get(
      `${CAMUNDA_URL}/task?processDefinitionKey=leave-process-v2`
    );
    res.json(response.data);
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
});

module.exports = router;
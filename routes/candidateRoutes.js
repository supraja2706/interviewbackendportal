const express = require("express");
const router = express.Router();
const Candidate = require("../models/Candidate");

// Create candidate
router.post("/", async (req, res) => {
  try {
    const candidate =
      new Candidate(req.body);

    const savedCandidate =
      await candidate.save();

    res.status(201).json(savedCandidate);
  } catch (error) {
    console.error(
      "Create candidate error:",
      error
    );

    res.status(500).json({
      message: "Candidate creation failed",
      error: error.message,
    });
  }
});

// Get all candidates
router.get("/", async (req, res) => {
  try {
    const candidates =
      await Candidate.find().sort({
        createdAt: -1,
      });

    res.status(200).json(candidates);
  } catch (error) {
    console.error(
      "Get candidates error:",
      error
    );

    res.status(500).json({
      message: "Candidates fetch failed",
      error: error.message,
    });
  }
});

// Update candidate scores and result
router.put("/:id", async (req, res) => {
  try {
    const updatedCandidate =
      await Candidate.findByIdAndUpdate(
        req.params.id,
        {
          aptitudeScore:
            req.body.aptitudeScore,
          technicalScore:
            req.body.technicalScore,
          hrScore:
            req.body.hrScore,
          result:
            req.body.result,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedCandidate) {
      return res.status(404).json({
        message: "Candidate not found",
      });
    }

    res.status(200).json(
      updatedCandidate
    );
  } catch (error) {
    console.error(
      "Update candidate error:",
      error
    );

    res.status(500).json({
      message: "Candidate update failed",
      error: error.message,
    });
  }
});

// Delete candidate
router.delete("/:id", async (req, res) => {
  try {
    const deletedCandidate =
      await Candidate.findByIdAndDelete(
        req.params.id
      );

    if (!deletedCandidate) {
      return res.status(404).json({
        message: "Candidate not found",
      });
    }

    res.status(200).json({
      message:
        "Candidate deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete candidate error:",
      error
    );

    res.status(500).json({
      message:
        "Candidate deletion failed",
      error: error.message,
    });
  }
});

module.exports = router;
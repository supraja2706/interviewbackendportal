const mongoose = require("mongoose");

const CandidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  qualification: String,
  domain: String,

  aptitudeScore: {
    type: Number,
    default: 0
  },

  technicalScore: {
    type: Number,
    default: 0
  },

  hrScore: {
    type: Number,
    default: 0
  },

  result: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model(
  "Candidate",
  CandidateSchema
);
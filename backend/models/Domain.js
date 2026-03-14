const mongoose = require("mongoose");

const domainSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  demandLevel: {
    type: String,
    enum: ["High", "Medium", "Low"]
  },
  skills: [String],
  projects: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Domain", domainSchema);

const mongoose = require("mongoose");

const domainSelectedSchema = new mongoose.Schema({
  studentEmail: { type: String, required: true },
  domainName: { type: String, required: true },
  domainId: { type: mongoose.Schema.Types.ObjectId, ref: "Domain", required: true },
  selectedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("DomainSelected", domainSelectedSchema);
const express = require("express");
const router = express.Router();
const DomainSelected = require("../models/DomainSelected");

router.post("/register", async (req, res) => {
  try {
    const { studentEmail, domainName, domainId } = req.body;

    const alreadyRegistered = await DomainSelected.findOne({
      studentEmail,
      domainId
    });

    if (alreadyRegistered) {
      return res.status(400).json({ message: "Already registered for this domain" });
    }

    const newRegistration = new DomainSelected({
      studentEmail,
      domainName,
      domainId
    });

    await newRegistration.save();

    res.status(201).json({ message: "Domain registered successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
// GET user domains by email
router.get("/user-domains/:email", async (req, res) => {
  try {
    const domains = await DomainSelected.find({
      studentEmail: req.params.email   // ✅ correct field
    });

    if (!domains.length) {
      return res.status(404).json({ message: "No domains found" });
    }

    // Return only domain names
    const domainNames = domains.map(d => d.domainName);

    res.json(domainNames);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;   // ⚠️ MUST be this line
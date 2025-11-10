const express = require("express");
const router = express.Router();
const Resume = require("./models/Resume");
const Contact = require("./models/Contact");

// Fetch Resume (Frontend will call this)
router.get("/api/resume", async (req, res) => {
  try {
    const resume = await Resume.findOne();
    if (!resume) {
      return res.status(404).json({ message: "No resume data found in database" });
    }
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: "Error while fetching resume data" });
  }
});

// Save Contact Form Data
router.post("/api/contact", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Message sent successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving message" });
  }
});


// TEMPORARY ROUTE TO INSERT SAMPLE RESUME DATA
// Use this *once*, then delete or comment out
router.get("/api/add-sample-resume", async (req, res) => {
  try {
    await Resume.create({
      name: "Kamal S Kumar",
      title: "Full Stack Developer",
      email: "kamalskumarksk@gmail.com",
      phone: "8157035187",
      about: "Passionate developer building user-friendly web applications using MERN Stack.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      education: [
        {
          institution: "CUSAT",
          degree: "M VOC Software Application Development",
          year: "2025"
        }
      ],
      experience: [
        {
          company: "CELLAR INNOVATIVES DEVELOPERS | Aluva, Kerala",
          role: "Intern Developer",
          duration: "1 Month",
          description: "Contributed to frontend and backend development."
        }
      ]
    });

    res.send("Sample resume inserted successfully!");
  } catch (err) {
    res.status(500).json({ message: "Error inserting sample resume" });
  }
});

module.exports = router;

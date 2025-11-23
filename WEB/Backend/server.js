require("dotenv").config({ path: __dirname + "/mail.env" });
console.log("Loaded MAIL_USER:", process.env.MAIL_USER);

const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// 👉 Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend"))); 

// POST route for contact form
app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;
  console.log("MAIL_USER:", process.env.MAIL_USER);
console.log("GMAIL_APP_PASSWORD:", process.env.GMAIL_APP_PASSWORD ? "Loaded ✅" : "Missing ❌");


  try {
    // ✅ Setup transporter with Gmail + App Password
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,          // your Gmail
        pass: process.env.GMAIL_APP_PASSWORD, // your App Password
      },
    });

    // ✅ Always send TO your main inbox
    await transporter.sendMail({
      from: process.env.MAIL_USER,   // must match Gmail account
      to: "suvarnatople2@gmail.com", // receiver (yourself)
      replyTo: email,                // visitor’s email (for replies)
      subject: `📩 New message from ${name}`,
      text: `
You have a new message from your website contact form:

Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    console.log("✅ Email sent successfully");
    res.json({ message: "Message sent successfully!" });

  } catch (error) {
    console.error("❌ Email sending failed:", error);
    res.status(500).json({ 
      message: "Error sending message", 
      error: error.message 
    });
  }
});
// ================== REVIEWS ==================

// In-memory reviews (initial dummy data)
let reviews = [
  { name: "Priya", rating: 5, review: "Amazing experience!" },

];

// GET all reviews
app.get("/reviews", (req, res) => {
  res.json(reviews);
});

// POST new review
app.post("/reviews", (req, res) => {
  const { name, rating, review } = req.body;

  // Validate fields
  if (!name || !rating || !review) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Convert rating to integer and store
  const newReview = { name, rating: parseInt(rating), review };
  reviews.push(newReview);

  res.json({ message: "✅ Review submitted successfully!" });
});



// Start server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));

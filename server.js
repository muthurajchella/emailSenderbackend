const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ CORS (allow your frontend)
app.use(cors({
    origin: "*"
}));

app.use(express.json());

// ✅ Moved transporter OUTSIDE API (important)
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ✅ API
app.post("/send-email", async (req, res) => {
    const { name, email, message } = req.body;

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: `Message from ${name}`,
            text: `Email: ${email}\nMessage: ${message}`
        });

        res.send("Email sent");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error");
    }
});

// ✅ FIXED PORT for deployment
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
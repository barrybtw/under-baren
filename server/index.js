import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from the parent directory
dotenv.config({ path: path.join(__dirname, "..", ".env") });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Email configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "Alle felter skal udfyldes",
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Ugyldig email adresse",
    });
  }

  try {
    // Email to the nightclub
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "mathiasschmidtke56@gmail.com",
      subject: `Under Buret Kontakt: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0;">Under Buret</h1>
            <p style="color: white; margin: 10px 0 0 0;">Ny Kontakt Besked</p>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">Kontakt Information</h2>
            <p style="margin: 10px 0;"><strong>Navn:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Emne:</strong> ${subject}</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <h3 style="color: #333;">Besked:</h3>
            <p style="color: #555; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="color: #999; font-size: 12px; margin-top: 20px;">
              Denne email blev sendt fra kontaktformularen på Under Buret hjemmesiden.
            </p>
          </div>
        </div>
      `,
      replyTo: email,
    };

    await transporter.sendMail(mailOptions);

    // Confirmation email to the sender
    const confirmationOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Tak for din besked til Under Buret",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0;">Under Buret</h1>
            <p style="color: white; margin: 10px 0 0 0;">Aalborgs Fedeste Natklub</p>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">Hej ${name}!</h2>
            <p style="color: #555; line-height: 1.6;">
              Tak for din besked. Vi har modtaget din henvendelse og vender tilbage hurtigst muligt.
            </p>
            <p style="color: #555; line-height: 1.6; margin-top: 20px;">
              Vi glæder os til at høre fra dig!
            </p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            <p style="color: #333; margin: 10px 0;"><strong>Din besked:</strong></p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-top: 10px;">
              <p style="margin: 0; color: #555; white-space: pre-wrap;">${message}</p>
            </div>
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            <div style="text-align: center; color: #666;">
              <p><strong>Under Buret</strong></p>
              <p>Jomfru Ane Gade 42, 9000 Aalborg</p>
              <p>📞 +45 98 12 34 56 | ✉️ info@underburet.dk</p>
            </div>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(confirmationOptions);

    res.status(200).json({
      success: true,
      message: "Besked sendt! Tjek din email for bekræftelse.",
    });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({
      success: false,
      message: "Der opstod en fejl. Prøv igen senere.",
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

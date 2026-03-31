const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your@gmail.com",
    pass: "app-password"
  }
});

exports.sendEmail = (to, subject, text) => {
  transporter.sendMail({ from: "Study Planner", to, subject, text });
};
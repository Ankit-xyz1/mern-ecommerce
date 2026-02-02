const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  auth: {
    user: process.env.SMTP_EMAIL || "8c5ae6001@smtp-brevo.com",
    pass: process.env.SMTP_KEY || "NO KEY FOUND",
  },
  connectionTimeout: 1000000, // in ms
});

exports.sendMail = async (receiverEmail, subject, body) => {
  await transporter.sendMail({
    from: process.env.EMAIL,
    to: receiverEmail,
    subject: subject,
    html: body
  });
};

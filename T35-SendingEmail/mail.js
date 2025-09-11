const transporter = require('./transporter')
const mailOptions = {
  from: "abc@gmail.com",           // sender
  to: "recipient@example.com",           // receiver
  subject: "Hello from Node.js!",        // subject line
  text: "This is a plain text email!",   // plain text body
  html: "<h1>Welcome 🎉</h1><p>This is an <b>HTML</b> email.</p>" // HTML body
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("Error sending email:", err);
  } else {
    console.log("Email sent:", info.response);
  }
});

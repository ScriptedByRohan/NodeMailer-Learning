import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

//create transport
const transporter = nodemailer.createTransport({
  //creates the email transporter
  host: "smtp.gmail.com", //gmail smtp server
  port: 465, //SMTP port for implicit TLS
  secure: true, //establish an encrypted connection immediately
  auth: {
    user: process.env.EMAIL_USER, //my gmail address
    pass: process.env.EMAIL_PASS, // my google app password
  },
});

//verify gmail connection
const verifyEmailConnection = async () => {
  try {
    await transporter.verify(); //it checks wether nodemailer can connect and autheticate with the configured SMTP server.
    console.log("Gmail SMTP connection successful");
  } catch (error) {
    console.log("Connection failed :", error.message);
  }
};

const sendEmail = async (to, subject, text) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER, //who is sending
      to: to, //who receives the email
      subject: subject, //email subject
      text: text,
    });

    console.log("Email sent:", info.messageId); //when nodemailer submits an email , it returns information about the operation messageId is an identifier for the email message , it is useful for debugging and tracking your application's sending operation

    return info;
  } catch (error) {
    console.log("Email sending failed:", error.message);
    throw error;
  }
};

export { transporter, verifyEmailConnection, sendEmail };

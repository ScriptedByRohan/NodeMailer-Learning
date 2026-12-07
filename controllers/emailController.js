import { sendEmail } from "../service/emailService.js";

export const sendTestEmail = async (req, res) => {
  try {
    const { to, subject, text } = req.body;

    // Check required fields
    if (!to || !subject || !text) {
      return res.status(400).json({
        success: false,
        message: "Please provide to, subject and text",
      });
    }

    // Send email
    await sendEmail(to, subject, text);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
};

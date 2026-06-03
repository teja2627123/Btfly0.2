import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, mobile, email, location, serviceRequired, message } = body;

    // Server-side validation
    if (!fullName || !mobile || !email || !location || !serviceRequired) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Configure Nodemailer transporter using Gmail SMTP credentials from env
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER || "butterfly.pcs2024@gmail.com";
    const pass = process.env.SMTP_PASS;

    if (!pass) {
      console.warn("SMTP_PASS is not configured in environment variables. Email will fail to send.");
      // In development, if credentials are not configured, we'll simulate a successful submission so testing works.
      if (process.env.NODE_ENV === "development") {
        console.log("Simulating email submission in development mode:", body);
        return NextResponse.json({
          success: true,
          message: "Simulated submission in development environment."
        });
      }
      return NextResponse.json(
        { success: false, error: "Email configuration error. Please contact the administrator." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // true for 465, false for other ports
      auth: {
        user,
        pass
      }
    });

    // Formatting date & time in IST (since business is based in Hyderabad, India)
    const submissionDateTime = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "long"
    });

    // Create a beautiful, structured HTML template for the email body
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <div style="text-align: center; border-bottom: 2px solid #10b981; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #0f172a; margin: 0; font-size: 22px;">New Inquiry Received</h2>
          <p style="color: #10b981; font-weight: bold; margin: 5px 0 0 0; text-transform: uppercase; font-size: 11px; tracking-spacing: 1px;">Butterfly Pest Control Services</p>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #475569; width: 35%; border-bottom: 1px solid #f1f5f9; font-size: 14px;">Full Name:</td>
            <td style="padding: 10px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9; font-size: 14px;">${fullName}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9; font-size: 14px;">Mobile Number:</td>
            <td style="padding: 10px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9; font-size: 14px;">
              <a href="tel:${mobile}" style="color: #10b981; text-decoration: none; font-weight: 500;">${mobile}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9; font-size: 14px;">Email Address:</td>
            <td style="padding: 10px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9; font-size: 14px;">
              <a href="mailto:${email}" style="color: #10b981; text-decoration: none;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9; font-size: 14px;">Selected Location:</td>
            <td style="padding: 10px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9; font-size: 14px;">${location}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9; font-size: 14px;">Service Requested:</td>
            <td style="padding: 10px 0; color: #0f172a; border-bottom: 1px solid #f1f5f9; font-size: 14px; font-weight: 500;">${serviceRequired}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; font-weight: bold; color: #475569; border-bottom: 1px solid #f1f5f9; font-size: 14px;">Submission Time:</td>
            <td style="padding: 10px 0; color: #64748b; border-bottom: 1px solid #f1f5f9; font-size: 13px;">${submissionDateTime}</td>
          </tr>
        </table>
        
        <div style="margin-top: 15px; padding: 15px; border-radius: 8px; bg-color: #f8fafc; border: 1px solid #f1f5f9; background-color: #f8fafc;">
          <h4 style="margin: 0 0 8px 0; color: #475569; font-size: 13px; font-weight: bold; text-transform: uppercase;">Message / Comments:</h4>
          <p style="margin: 0; color: #334155; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${message || "No additional comments provided."}</p>
        </div>

        <div style="margin-top: 25px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 15px;">
          This inquiry was sent automatically from the Butterfly Pest Control website form desk.
        </div>
      </div>
    `;

    // Send email to butterfly.pcs2024@gmail.com
    await transporter.sendMail({
      from: `"${fullName}" <${user}>`, // Must send from the authenticated Gmail address to pass SMTP validation
      to: "butterfly.pcs2024@gmail.com",
      replyTo: email, // Set Reply-To to the client's email so the business can hit Reply
      subject: "New Website Inquiry - Butterfly Pest Control",
      text: `
New Website Inquiry - Butterfly Pest Control
-------------------------------------------
Name: ${fullName}
Mobile Number: ${mobile}
Email: ${email}
Location: ${location}
Service Required: ${serviceRequired}
Message: ${message || "N/A"}
Submission Date & Time: ${submissionDateTime}
      `,
      html: htmlBody
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "Failed to send email. Please try again later.";
    console.error("Nodemailer Email Error Details:", error);
    return NextResponse.json(
      { success: false, error: errorMsg },
      { status: 500 }
    );
  }
}

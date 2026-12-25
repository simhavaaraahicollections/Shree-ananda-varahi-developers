"use server";

import { z } from "zod";
import nodemailer from "nodemailer";

const enquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  project: z.string().optional(),
  message: z.string().min(5, "Message must be at least 5 characters."),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;

export interface ActionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export async function submitEnquiryAction(prevState: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    const rawData = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      project: formData.get("project") as string,
      message: formData.get("message") as string,
    };

    const validatedData = enquirySchema.safeParse(rawData);

    if (!validatedData.success) {
      return {
        success: false,
        message: "Validation failed. Please check the fields below.",
        errors: validatedData.error.flatten().fieldErrors,
      };
    }

    const { name, phone, email, project, message } = validatedData.data;

    // Use SMTP configuration from environment variables (.env.local)
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
    const smtpUser = process.env.SMTP_USER || "shreeanandavarahidevelopers@gmail.com";
    const smtpPass = process.env.SMTP_PASS || "qzhd fvng ziku xoqe";

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const adminMailOptions = {
      from: `"${name}" <${smtpUser}>`,
      to: smtpUser,
      replyTo: email,
      subject: `New Property Enquiry from ${name} — ${project || "General Project Inquiry"}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; color: #1c1917; background-color: #fafaf9; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #e7e5e4;">
          <h2 style="color: #b45309; border-bottom: 2px solid #f59e0b; padding-bottom: 12px; margin-top: 0; font-family: Georgia, serif;">
            Shree Ananda Varahi Developers — New Website Enquiry
          </h2>
          <p style="font-size: 15px; color: #44403c;">You have received a new inquiry from your website contact form:</p>

          <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
            <tr style="border-bottom: 1px solid #e7e5e4;">
              <td style="padding: 10px; font-weight: bold; width: 140px; color: #78350f;">Full Name:</td>
              <td style="padding: 10px; color: #1c1917;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e7e5e4;">
              <td style="padding: 10px; font-weight: bold; color: #78350f;">Phone:</td>
              <td style="padding: 10px; color: #1c1917;"><a href="tel:${phone}" style="color: #d97706; text-decoration: none; font-weight: bold;">${phone}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #e7e5e4;">
              <td style="padding: 10px; font-weight: bold; color: #78350f;">Email:</td>
              <td style="padding: 10px; color: #1c1917;"><a href="mailto:${email}" style="color: #d97706; text-decoration: none;">${email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #e7e5e4;">
              <td style="padding: 10px; font-weight: bold; color: #78350f;">Selected Project:</td>
              <td style="padding: 10px; color: #1c1917; font-weight: 600;">${project || "General Consultation"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #78350f; vertical-align: top;">Message:</td>
              <td style="padding: 10px; color: #1c1917; white-space: pre-wrap; background-color: #ffffff; border-radius: 8px; border: 1px solid #e7e5e4;">${message}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e7e5e4; text-align: center; font-size: 12px; color: #78716c;">
            Sent automatically to <strong>${smtpUser}</strong> via Shree Ananda Varahi Developers Contact Form.
          </div>
        </div>
      `,
    };

    // Client Confirmation / Thank You Email
    const clientMailOptions = {
      from: `"Shree Ananda Varahi Developers" <${smtpUser}>`,
      to: email,
      subject: `Thank you for contacting Shree Ananda Varahi Developers!`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; color: #1c1917; background-color: #fafaf9; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #e7e5e4;">
          <div style="text-align: center; margin-bottom: 20px; border-bottom: 2px solid #f59e0b; padding-bottom: 16px;">
            <h2 style="color: #b45309; margin: 0; font-family: Georgia, serif; font-size: 22px;">Shree Ananda Varahi Developers</h2>
            <p style="color: #78350f; font-size: 12px; margin-top: 4px; text-transform: uppercase; letter-spacing: 1px; font-weight: bold;">Vedamsa Maa Srinivasam • Narsingi, Hyderabad</p>
          </div>

          <h3 style="color: #1c1917; font-size: 18px; margin-top: 0;">Dear ${name},</h3>
          
          <p style="font-size: 15px; color: #44403c; line-height: 1.6;">
            Thank you for reaching out to <strong>Shree Ananda Varahi Developers</strong>! We have successfully received your inquiry regarding <strong>${project || "our residential developments in Narsingi, Hyderabad"}</strong>.
          </p>

          <p style="font-size: 15px; color: #44403c; line-height: 1.6;">
            Our dedicated sales specialist is reviewing your request and will contact you shortly to provide detailed floor plans, site visit schedules, and pricing information.
          </p>

          <div style="background-color: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #e7e5e4; margin: 20px 0;">
            <h4 style="margin-top: 0; color: #b45309; font-size: 14px; margin-bottom: 8px;">Summary of your submission:</h4>
            <ul style="margin: 0; padding-left: 20px; font-size: 14px; color: #44403c; line-height: 1.5;">
              <li><strong>Name:</strong> ${name}</li>
              <li><strong>Phone:</strong> ${phone}</li>
              <li><strong>Project:</strong> ${project || "General Project Enquiry"}</li>
              <li><strong>Message:</strong> ${message}</li>
            </ul>
          </div>

          <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; margin: 20px 0; border-radius: 4px;">
            <p style="margin: 0; font-size: 14px; color: #92400e; line-height: 1.5;">
              <strong>Need Immediate Assistance?</strong><br />
              Feel free to call our sales helpline directly at <a href="tel:9848448474" style="color: #b45309; font-weight: bold; text-decoration: underline;">984-844-8474</a>.
            </p>
          </div>

          <p style="font-size: 14px; color: #44403c; line-height: 1.6;">
            Warm regards,<br />
            <strong>Sales & Client Relations Team</strong><br />
            Shree Ananda Varahi Developers<br />
            <span style="font-size: 12px; color: #78716c;">KK Towers, Flat no. 301, 3rd floor, Prestige Enclave, Opp: Madhura Nagar, Hyderabad, Telangana 500038</span>
          </p>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #e7e5e4; text-align: center; font-size: 12px; color: #78716c;">
            © ${new Date().getFullYear()} Shree Ananda Varahi Developers. All rights reserved.<br />
            <a href="https://shreeanandavarahidevelopers.com" style="color: #b45309; text-decoration: none;">www.shreeanandavarahidevelopers.com</a>
          </div>
        </div>
      `,
    };

    // Send admin notification & client return email in parallel
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(clientMailOptions).catch((err) => {
        console.error("Failed to send client thank-you auto-reply:", err);
      }),
    ]);

    return {
      success: true,
      message: `Thank you, ${name}! Your enquiry has been received. Our sales team will get in touch shortly.`,
    };
  } catch (error) {
    console.error("Failed to send enquiry email via SMTP:", error);
    return {
      success: false,
      message: "An unexpected error occurred while sending your message. Please try calling us directly at 984-844-8474.",
    };
  }
}

import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const SENDER_EMAIL = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

export const sendEmail = async (to, url, txt, subject, template) => {
    try {
        if (!resend || !RESEND_API_KEY) {
            console.log("⚠️  Resend not configured - email not sent");
            console.log("📧 Would send email to:", to);
            console.log("📧 Subject:", subject);
            return;
        }

        const { data, error } = await resend.emails.send({
            from: SENDER_EMAIL,
            to: to,
            subject: subject,
            html: template(to, url),
        });

        if (error) {
            console.error("❌ Resend error:", error);
        } else {
            console.log("✅ Email sent successfully! ID:", data?.id);
        }
    } catch (err) {
        console.error("❌ Error sending email:", err);
    }
};
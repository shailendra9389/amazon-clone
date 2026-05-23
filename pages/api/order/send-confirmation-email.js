import nc from "next-connect";
import { sendEmail } from "../../../utils/sendEmails";
import { orderConfirmationTemplate, setOrderData } from "../../../emails/orderConfirmationTemplate";

const handler = nc();

handler.post(async (req, res) => {
    try {
        console.log("📧 [API] Received email request");
        const { email, orderId, total, products, shippingAddress } = req.body;
        
        console.log("📧 [API] To:", email);
        console.log("📧 [API] Order ID:", orderId);
        
        if (!email || !orderId) {
            console.error("❌ [API] Missing required fields");
            return res.status(400).send({ message: "Missing required fields" });
        }

        const orderData = {
            orderId,
            total,
            products: products || [],
            shippingAddress: shippingAddress || {},
            date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        };

        const subject = `Order Confirmation - ${orderId}`;
        
        console.log("📧 [API] Setting order data...");
        setOrderData(orderData);
        
        console.log("📧 [API] Calling sendEmail...");
        await sendEmail(email, "", "", subject, orderConfirmationTemplate);

        console.log("✅ [API] Email sent successfully!");
        res.status(200).send({ message: "Order confirmation email sent successfully!" });
    } catch (error) {
        console.error("❌ [API] Email error:", error);
        res.status(500).send({ message: "Failed to send email" });
    }
});

export default handler;

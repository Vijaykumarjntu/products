import nodemailer from 'nodemailer';

// Create transporter (using Gmail as example)
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS  // Your app password
    }
});

export const sendOrderConfirmationEmail = async (userEmail, order, userName) => {
    try {
        const itemsList = order.items.map(item => 
            `- ${item.product.name} (Size: ${item.size}, Qty: ${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`
        ).join('\n');

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Order Confirmation - #${order._id}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #333;">Thank you for your order, ${userName}!</h2>
                    <p>Your order has been confirmed and is being processed.</p>
                    
                    <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
                        <h3 style="margin-top: 0;">Order Details:</h3>
                        <p><strong>Order ID:</strong> ${order._id}</p>
                        <p><strong>Order Date:</strong> ${new Date(order.orderDate).toLocaleDateString()}</p>
                        <p><strong>Total Amount:</strong> $${order.totalAmount.toFixed(2)}</p>
                    </div>

                    <div style="margin: 20px 0;">
                        <h3>Items Ordered:</h3>
                        <pre style="background: white; padding: 15px; border-radius: 5px; border: 1px solid #ddd;">${itemsList}</pre>
                    </div>

                    <p>We'll notify you once your order ships.</p>
                    <p>Thank you for shopping with us!</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log('Order confirmation email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
        throw new Error('Failed to send confirmation email');
    }
};
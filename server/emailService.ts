// Email service using SendGrid connector
// The SendGrid connector will be setup by the user via integration

interface OrderConfirmationData {
  customerName: string;
  customerEmail: string;
  orderId: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  shippingAddress: string;
}

function generateOrderConfirmationHTML(data: OrderConfirmationData): string {
  const itemsHTML = data.items.map(item => `
    <tr style="border-bottom: 1px solid #eee;">
      <td style="padding: 12px; text-align: left;">${item.name}</td>
      <td style="padding: 12px; text-align: center;">×${item.quantity}</td>
      <td style="padding: 12px; text-align: right;">₹${item.price}</td>
    </tr>
  `).join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 20px; margin-bottom: 30px; }
        .logo { font-size: 28px; font-weight: bold; color: #d4af37; }
        .content { margin-bottom: 30px; }
        .order-items { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .total { text-align: right; font-size: 18px; font-weight: bold; color: #d4af37; padding-top: 10px; }
        .footer { text-align: center; color: #666; font-size: 12px; border-top: 1px solid #eee; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Au</div>
          <h1>Order Confirmation</h1>
        </div>
        <div class="content">
          <p>Hi ${data.customerName},</p>
          <p>Thank you for your order! We're thrilled you chose Aurum. Your beautiful pieces are being prepared with love.</p>
          
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> ${data.orderId}</p>
          
          <h3>Items</h3>
          <table class="order-items">
            <thead style="background-color: #f5f5f5;">
              <tr>
                <th style="padding: 12px; text-align: left;">Item</th>
                <th style="padding: 12px; text-align: center;">Qty</th>
                <th style="padding: 12px; text-align: right;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHTML}
            </tbody>
          </table>
          
          <p class="total">Total: ₹${data.totalAmount}</p>
          
          <h3>Shipping Address</h3>
          <p>${data.shippingAddress}</p>
          
          <p style="margin-top: 30px;">You'll receive tracking information soon. If you have any questions, reach out to us at hello@aurum.com</p>
          
          <p>For Whatever You Wanna Serve ✨</p>
        </div>
        <div class="footer">
          <p>© Aurum Jewelry. All rights reserved.</p>
          <p>This is an automated message, please don't reply to this email.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

function generateOTPEmailHTML(otp: string): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #d4af37; padding-bottom: 20px; margin-bottom: 30px; }
        .logo { font-size: 28px; font-weight: bold; color: #d4af37; }
        .otp-box { background-color: #f5f5f5; text-align: center; padding: 20px; border-radius: 8px; margin: 30px 0; }
        .otp { font-size: 32px; font-weight: bold; color: #d4af37; letter-spacing: 2px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Au</div>
          <h1>Login Verification</h1>
        </div>
        <div class="content">
          <p>Your login verification code is:</p>
          <div class="otp-box">
            <p class="otp">${otp}</p>
            <p style="color: #999; font-size: 12px;">This code expires in 15 minutes</p>
          </div>
          <p>If you didn't request this code, please ignore this email.</p>
          <p>For Whatever You Wanna Serve ✨</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function sendOrderConfirmationEmail(data: OrderConfirmationData): Promise<boolean> {
  try {
    const html = generateOrderConfirmationHTML(data);
    
    console.log(`[SENDGRID] Sending order confirmation to ${data.customerEmail}`);
    
    // In production, this will use the SendGrid connector:
    // const response = await fetch('/api/email/send', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     to: data.customerEmail,
    //     subject: `Order Confirmation - Aurum Order #${data.orderId.slice(0, 8)}`,
    //     html,
    //   })
    // });
    
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
}

export async function sendOTPEmail(email: string, otp: string): Promise<boolean> {
  try {
    const html = generateOTPEmailHTML(otp);
    
    console.log(`[SENDGRID] Sending OTP email to ${email}`);
    
    // In production:
    // const response = await fetch('/api/email/send', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     to: email,
    //     subject: 'Your Aurum Verification Code',
    //     html,
    //   })
    // });
    
    return true;
  } catch (error) {
    console.error("Error sending OTP email:", error);
    return false;
  }
}

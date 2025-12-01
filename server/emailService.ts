// SendGrid email service - Uses Replit's SendGrid connector
import sgMail from '@sendgrid/mail';

async function getUncachableSendGridClient() {
  try {
    const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME || 'api.replit.com';
    const replitToken = process.env.REPL_IDENTITY || process.env.WEB_REPL_RENEWAL;
    
    if (!replitToken) {
      console.error('No Replit token found');
      throw new Error('Replit token not available');
    }

    const tokenHeader = process.env.REPL_IDENTITY ? 'repl ' + process.env.REPL_IDENTITY : 'depl ' + process.env.WEB_REPL_RENEWAL;
    
    const response = await fetch(
      `https://${hostname}/api/v2/connection?include_secrets=true&connector_names=sendgrid`,
      {
        headers: {
          'Accept': 'application/json',
          'X-Replit-Token': tokenHeader
        }
      }
    );

    if (!response.ok) {
      console.error(`Failed to fetch SendGrid connection: ${response.status}`);
      throw new Error('Failed to fetch SendGrid credentials');
    }

    const data = await response.json();
    const connection = data.items?.[0];

    if (!connection?.settings?.api_key || !connection?.settings?.from_email) {
      console.error('SendGrid connection missing api_key or from_email', { connection });
      throw new Error('SendGrid not properly configured');
    }

    sgMail.setApiKey(connection.settings.api_key);
    return {
      client: sgMail,
      fromEmail: connection.settings.from_email
    };
  } catch (error) {
    console.error('Error getting SendGrid client:', error);
    throw error;
  }
}

export interface OrderConfirmationData {
  customerName: string;
  customerEmail: string;
  orderId: string;
  items: any[];
  totalAmount: number;
  shippingAddress: string;
}

export async function sendOrderConfirmationEmail(data: OrderConfirmationData) {
  try {
    console.log('Attempting to send order confirmation email to:', data.customerEmail);
    const { client, fromEmail } = await getUncachableSendGridClient();

    const itemsHtml = data.items
      .map(
        (item) => `
      <tr style="border-bottom: 1px solid #eee;">
        <td style="padding: 12px; text-align: left;">${item.name}</td>
        <td style="padding: 12px; text-align: center;">x${item.quantity}</td>
        <td style="padding: 12px; text-align: right;">₹${(item.price / 100).toFixed(2)}</td>
      </tr>
    `
      )
      .join('');

    const subtotal = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = data.totalAmount;
    const shipping = total - subtotal;

    const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #d4af37 0%, #f0e68c 100%); padding: 30px; text-align: center; color: #333; border-radius: 8px 8px 0 0; }
          .header h1 { margin: 0; font-size: 28px; font-weight: 600; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .order-id { font-size: 14px; color: #666; margin-top: 10px; }
          .section { margin: 20px 0; }
          .section-title { font-size: 16px; font-weight: 600; margin-bottom: 15px; color: #333; }
          table { width: 100%; border-collapse: collapse; margin: 15px 0; }
          th { background: #f0f0f0; padding: 12px; text-align: left; font-weight: 600; border-bottom: 2px solid #ddd; }
          .summary { background: white; padding: 20px; border-radius: 6px; border: 1px solid #eee; margin: 20px 0; }
          .summary-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
          .summary-row.total { border-bottom: none; font-weight: 600; font-size: 18px; color: #d4af37; padding-top: 12px; }
          .address { background: white; padding: 15px; border-radius: 6px; border: 1px solid #eee; line-height: 1.6; }
          .payment-method { background: #fff9e6; padding: 15px; border-radius: 6px; border-left: 4px solid #d4af37; margin: 15px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; border-top: 1px solid #eee; padding-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Order Confirmed!</h1>
            <div class="order-id">Order #${data.orderId.substring(0, 8).toUpperCase()}</div>
          </div>

          <div class="content">
            <p>Hi ${data.customerName},</p>
            <p>Thank you for your order from Aurum handmade jewelry! We're thrilled to have you. Your order has been confirmed and we're preparing it for shipment.</p>

            <div class="section">
              <div class="section-title">Order Details</div>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
              </table>
            </div>

            <div class="summary">
              <div class="summary-row">
                <span>Subtotal:</span>
                <span>₹${(subtotal / 100).toFixed(2)}</span>
              </div>
              <div class="summary-row">
                <span>Shipping:</span>
                <span>₹${(shipping / 100).toFixed(2)}</span>
              </div>
              <div class="summary-row total">
                <span>Total:</span>
                <span>₹${(total / 100).toFixed(2)}</span>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Shipping Address</div>
              <div class="address">
                ${data.shippingAddress.split(',').map(line => line.trim()).join('<br>')}
              </div>
            </div>

            <div class="section">
              <div class="section-title">Payment Method</div>
              <div class="payment-method">
                <strong>Cash on Delivery (COD)</strong><br>
                Payment will be collected at the time of delivery.
              </div>
            </div>

            <p>You'll receive a shipping update once your order is dispatched. If you have any questions, feel free to reach out to us.</p>

            <div class="footer">
              <p>Aurum Handmade Jewelry - Beachy Ocean Aesthetic</p>
              <p>Questions? Contact us at support@aurum.com</p>
            </div>
          </div>
        </div>
      </body>
    </html>
    `;

    const msg = {
      to: data.customerEmail,
      from: fromEmail,
      subject: `Order Confirmation - Aurum Jewelry #${data.orderId.substring(0, 8).toUpperCase()}`,
      html: htmlContent,
    };

    console.log('Sending email with from:', fromEmail);
    await client.send(msg);
    console.log(`✓ Order confirmation email sent to ${data.customerEmail}`);
  } catch (error) {
    console.error('Failed to send order confirmation email:', error);
    // Don't throw - allow order to proceed even if email fails
  }
}

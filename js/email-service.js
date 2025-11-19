// Email Notification Service with Resend.com - DEBUG VERSION
console.log('📧 Loading email service...');

class EmailService {
    constructor() {
        console.log('🔧 EmailService constructor called');
        this.RESEND_API_KEY = 're_NEorEYQM_CA3SGZUXMBgtDAqVptzQyP8v';
        this.adminEmail = 'wm9368826@gmail.com';
        this.fromEmail = 'onboarding@resend.dev';
        console.log('✅ EmailService initialized with API key:', this.RESEND_API_KEY ? 'Present' : 'Missing');
    }

    // Send email using Resend API
    async sendEmail(to, subject, htmlContent) {
        console.log('📤 Attempting to send email to:', to);
        console.log('📧 Subject:', subject);
        
        try {
            console.log('🔑 Using API key:', this.RESEND_API_KEY ? 'Present' : 'MISSING!');
            console.log('🌐 Making fetch request to Resend API...');
            
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.RESEND_API_KEY}`
                },
                body: JSON.stringify({
                    from: `Milan Crochet <${this.fromEmail}>`,
                    to: [to],
                    subject: subject,
                    html: htmlContent
                })
            });

            console.log('📡 API Response status:', response.status);
            console.log('📡 API Response headers:', response.headers);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ API Error Response:', errorText);
                
                let errorData;
                try {
                    errorData = JSON.parse(errorText);
                } catch (e) {
                    errorData = { message: errorText };
                }
                
                throw new Error(`Email failed: ${errorData.message || 'Unknown error'}`);
            }

            const result = await response.json();
            console.log('✅ Email sent successfully to:', to);
            console.log('📨 Response:', result);
            return true;
            
        } catch (error) {
            console.error('❌ Email sending failed:', error);
            console.error('❌ Error name:', error.name);
            console.error('❌ Error message:', error.message);
            console.error('❌ Error stack:', error.stack);
            
            // Check if it's a CORS error
            if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
                console.error('🚫 CORS ERROR: Cannot make request from file:// or localhost without server');
                console.error('💡 SOLUTION: Run this through a local server (python -m http.server 8000)');
            }
            
            return false;
        }
    }

    async sendNewOrderAlert(order, customer) {
        console.log('🆕 Sending new order alert for order:', order.id);
        const subject = `🆕 New Order #${order.id}`;
        const html = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #f97316;">New Order Received! 🎉</h2>
                <p><strong>Order ID:</strong> ${order.id}</p>
                <p><strong>Customer:</strong> ${customer.name || customer.email}</p>
                <p><strong>Amount:</strong> KSh ${order.total_amount}</p>
            </div>
        `;
        return await this.sendEmail(this.adminEmail, subject, html);
    }
}

// Create global instance
console.log('🚀 Creating global emailService instance...');
window.emailService = new EmailService();
console.log('✅ Email service loaded successfully. Available as window.emailService');
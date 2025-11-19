// Replace your email-service.js with this
class EmailService {
    constructor() {
        this.emailjsConfig = {
            serviceId: 'your_service_id', // Get from emailjs.com
            templateId: 'your_template_id', 
            userId: 'your_public_user_id' // Public key only
        };
    }

    async sendEmail(to, subject, htmlContent) {
        try {
            // You'll need to set up EmailJS template first
            const templateParams = {
                to_email: to,
                subject: subject,
                message: htmlContent,
                from_name: 'Milan Crochet'
            };

            // Load EmailJS library
            await this.loadEmailJS();
            
            return await window.emailjs.send(
                this.emailjsConfig.serviceId,
                this.emailjsConfig.templateId,
                templateParams
            );
        } catch (error) {
            console.error('Email failed:', error);
            return false;
        }
    }

    loadEmailJS() {
        return new Promise((resolve) => {
            if (window.emailjs) {
                resolve();
                return;
            }
            
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
            script.onload = () => {
                window.emailjs.init(this.emailjsConfig.userId);
                resolve();
            };
            document.head.appendChild(script);
        });
    }
        }

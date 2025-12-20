# EmailJS Setup Guide for aapka-lawyer.in

This guide will help you set up EmailJS so your contact form can send actual emails.

## 📧 What is EmailJS?

EmailJS allows you to send emails directly from JavaScript without a backend server. It's perfect for static websites like yours!

**Benefits:**
- ✅ No backend server needed
- ✅ 200 emails/month FREE
- ✅ Easy setup (10-15 minutes)
- ✅ Supports Gmail, Outlook, and more
- ✅ Email templates with customization

---

## 🚀 Step-by-Step Setup

### Step 1: Create EmailJS Account

1. Go to: **https://dashboard.emailjs.com/sign-up**
2. Sign up with your email or Google account
3. Verify your email address
4. Login to the dashboard

---

### Step 2: Add Email Service

1. Click **"Add New Service"** in the dashboard
2. Choose your email provider:
   - **Gmail** (recommended for most users)
   - **Outlook/Hotmail**
   - **Yahoo**
   - Or any other SMTP service

#### For Gmail:
1. Select **"Gmail"**
2. Click **"Connect Account"**
3. Sign in with your Gmail account
4. Allow EmailJS permissions
5. Your Service ID will be shown (save this!)

#### For Other Services:
1. Select your provider
2. Enter your email credentials
3. Follow the provider-specific setup
4. Save the Service ID

**📝 Note:** Save your **Service ID** - you'll need it later!

---

### Step 3: Create Email Template

1. Go to **"Email Templates"** in the sidebar
2. Click **"Create New Template"**
3. Use this template structure:

**Subject Line:**
```
New Consultation Request from {{from_name}}
```

**Email Body:**
```
You have received a new consultation request from aapka-lawyer.in website.

CLIENT DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: {{from_name}}
Email: {{from_email}}
Phone: {{from_phone}}
Problem Type: {{problem_type}}

MESSAGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This email was sent from the contact form at aapka-lawyer.in
```

4. **To Email:** Set to your email where you want to receive inquiries
5. **From Name:** {{from_name}}
6. **Reply To:** {{from_email}}
7. Click **"Save"**
8. Copy your **Template ID**

---

### Step 4: Get Your Public Key

1. Go to **"Account"** in the sidebar
2. Find **"API Keys"** section
3. Copy your **Public Key** (starts with a random string)

---

### Step 5: Update Your Website Code

Now update the configuration in your website:

1. Open: `assets/js/main.js`
2. Find this section (around line 8-14):

```javascript
const EMAILJS_CONFIG = {
    publicKey: 'YOUR_PUBLIC_KEY',      // Replace with your EmailJS Public Key
    serviceId: 'YOUR_SERVICE_ID',      // Replace with your EmailJS Service ID
    templateId: 'YOUR_TEMPLATE_ID'     // Replace with your EmailJS Template ID
};
```

3. Replace with your actual values:

```javascript
const EMAILJS_CONFIG = {
    publicKey: 'your_actual_public_key_here',
    serviceId: 'service_abc123xyz',
    templateId: 'template_xyz789abc'
};
```

4. Save the file

---

## ✅ Testing Your Setup

1. Open your website in a browser
2. Fill out the contact form completely
3. Click **"Request Consultation"**
4. You should see:
   - Button changes to "Sending..."
   - Success message appears
   - Email arrives in your inbox within 1-2 minutes

### If Testing Fails:

**Check Browser Console:**
1. Press `F12` to open DevTools
2. Go to "Console" tab
3. Look for error messages

**Common Issues:**

❌ **"EmailJS is not loaded"**
- Check your internet connection
- Make sure the EmailJS CDN is loading

❌ **"Failed to send email"**
- Verify all three credentials are correct
- Check if Service is connected properly
- Ensure Template ID matches

❌ **"YOUR_PUBLIC_KEY not configured"**
- You forgot to replace the placeholder values
- Check spelling and copy-paste credentials again

---

## 📊 EmailJS Dashboard Features

### View Sent Emails
- Go to **"Dashboard"** → **"History"**
- See all sent emails with timestamps
- Check delivery status

### Email Quota
- Free plan: **200 emails/month**
- Check usage in dashboard
- Upgrade if you need more

### Auto-Reply (Optional)
You can set up automatic replies to users:
1. Create a second template for auto-reply
2. Send it back to {{from_email}}
3. Trigger from the first email's success

---

## 🔒 Security Best Practices

1. **Public Key is Safe:**
   - It's designed to be public
   - Can be exposed in frontend code
   - No security risk

2. **Protect Your Account:**
   - Use strong password
   - Enable 2FA if available
   - Don't share Service credentials

3. **Rate Limiting:**
   - EmailJS has built-in spam protection
   - 200 emails/month limit prevents abuse
   - Monitor your dashboard regularly

---

## 🎨 Advanced Customization

### Custom Email Styling

In your EmailJS template, you can use HTML:

```html
<div style="font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5;">
  <h2 style="color: #1e40af;">New Consultation Request</h2>
  <div style="background: white; padding: 20px; border-radius: 8px;">
    <p><strong>Name:</strong> {{from_name}}</p>
    <p><strong>Email:</strong> {{from_email}}</p>
    <p><strong>Phone:</strong> {{from_phone}}</p>
    <p><strong>Problem:</strong> {{problem_type}}</p>
    <hr>
    <p>{{message}}</p>
  </div>
</div>
```

### Add Auto-Reply

Update the JavaScript to send confirmation to user:

```javascript
// After successful send, send auto-reply
emailjs.send('YOUR_SERVICE_ID', 'YOUR_AUTOREPLY_TEMPLATE_ID', {
    to_email: formData.email,
    to_name: formData.name
});
```

---

## 📈 Upgrade Plans (Optional)

If you need more emails:

| Plan | Emails/Month | Price |
|------|-------------|-------|
| Free | 200 | $0 |
| Personal | 1,000 | $7/month |
| Professional | 10,000 | $15/month |
| Enterprise | Custom | Contact them |

For your website, the **free plan** should be sufficient!

---

## 🆘 Troubleshooting

### Problem: Emails not arriving

**Solutions:**
1. Check spam/junk folder
2. Verify "To Email" in template
3. Test with different email address
4. Check EmailJS dashboard history

### Problem: Form shows loading forever

**Solutions:**
1. Check browser console for errors
2. Verify internet connection
3. Test Service connection in EmailJS dashboard
4. Make sure all credentials are correct

### Problem: Rate limit exceeded

**Solutions:**
1. Check dashboard for usage
2. Clear spam submissions
3. Add reCAPTCHA for protection
4. Upgrade plan if legitimate traffic

---

## 📞 Support

**EmailJS Support:**
- Documentation: https://www.emailjs.com/docs/
- Support Email: support@emailjs.com
- Community Forum: https://www.emailjs.com/community/

**Your Website:**
- Contact: +91 88515 04573
- Website: aapka-lawyer.in

---

## ✨ You're All Set!

Once configured, your contact form will:
- ✅ Validate all inputs
- ✅ Send real emails to your inbox
- ✅ Show success message to users
- ✅ Work without any backend server
- ✅ Handle 200 submissions/month free

**Need help?** Check the browser console for detailed error messages or contact EmailJS support!

---

**Last Updated:** December 2025
**Version:** 1.0


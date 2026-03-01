# Formsubmit.co Setup Guide

Your contact form now uses **Formsubmit.co** - the simplest solution! No sign-up required, just add your email!

## Setup Steps (Takes 1 minute!):

### 1. Add Your Email
1. Open the `.env` file in your project root
2. Replace `your.email@example.com` with your actual email:

```
VITE_FORMSUBMIT_EMAIL=your.email@example.com
```

3. Save the file

### 2. Restart Your Server
```bash
npm run dev
```

### 3. Verify Your Email (First Time Only)
1. Go to your portfolio: http://localhost:8080
2. Scroll to the contact form
3. Fill it out and submit
4. **Check your email inbox** - Formsubmit will send you a verification email
5. **Click the confirmation link** in the email
6. Done! Your contact form is now active!

## That's it! 🎉

Your contact form will now send all submissions directly to your email inbox!

## How It Works

- 📧 Form submissions are sent directly to your email
- 🚀 No backend server needed
- 🔑 No API keys or complex setup
- 💰 Completely free (unlimited emails!)
- ⚡ Takes just 1 minute to set up

## Features Included

- ✅ Email notifications for each submission
- ✅ Professional table format
- ✅ No CAPTCHA (disabled for better UX)
- ✅ Custom subject line
- ✅ No ads or branding

## Example Email You'll Receive

```
From: Formsubmit.co
Subject: Portfolio Contact: [Subject from form]

Name: John Doe
Email: john@example.com
Subject: Project Inquiry
Message: I'd like to discuss a project...
```

## Troubleshooting

- **Not receiving emails?** Check your spam folder
- **First submission not working?** You need to verify your email first
- **Still not working?** Make sure your email in `.env` is correct

## Want to Customize?

You can add more features to formsubmit by adding hidden fields:
- Redirect after submission
- Custom reply-to address
- CC/BCC emails
- And more!

Visit https://formsubmit.co/ for advanced options.

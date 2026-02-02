# Under Buret - Email Server Setup

This server handles contact form submissions and sends emails to mathiasschmidtke56@gmail.com.

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Email Settings

You need to set up a Gmail account to send emails. Follow these steps:

1. **Create or use a Gmail account** for sending emails
2. **Enable 2-Step Verification** on your Google Account:
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification if not already enabled

3. **Create an App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Under Buret Server"
   - Copy the 16-character password

4. **Update the `.env` file** in the root directory:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-character-app-password
   PORT=3001
   ```

### 3. Start the Server

From the `server` directory:

```bash
npm run dev    # For development (with auto-restart)
# or
npm start      # For production
```

The server will run on `http://localhost:3001`

### 4. Start the Frontend

In a separate terminal, from the root directory:

```bash
pnpm dev
```

## How It Works

1. User fills out the contact form on the website
2. Form data is sent to `POST /api/contact`
3. Server validates the data
4. Two emails are sent:
   - One to mathiasschmidtke56@gmail.com with the message
   - One confirmation email to the sender

## API Endpoints

- `POST /api/contact` - Submit contact form
  - Body: `{ name, email, subject, message }`
  - Returns: `{ success: boolean, message: string }`

- `GET /api/health` - Health check
  - Returns: `{ status: "OK", message: "Server is running" }`

## Alternative Email Services

If you prefer not to use Gmail, you can modify the transporter in `server/index.js`:

### Using SendGrid:

```javascript
const transporter = nodemailer.createTransport({
  host: "smtp.sendgrid.net",
  port: 587,
  auth: {
    user: "apikey",
    pass: process.env.SENDGRID_API_KEY,
  },
});
```

### Using Outlook/Hotmail:

```javascript
const transporter = nodemailer.createTransport({
  service: "hotmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});
```

## Troubleshooting

**Error: "Invalid login"**

- Make sure you're using an App Password, not your regular Gmail password
- Verify 2-Step Verification is enabled

**Error: "Connection timeout"**

- Check your internet connection
- Some networks block SMTP ports (try a different network)

**Error: "ECONNREFUSED"**

- Make sure the server is running on port 3001
- Check if another service is using port 3001

## Security Notes

- Never commit the `.env` file to Git
- The `.env` file is already in `.gitignore`
- Use environment variables in production
- Consider rate limiting for production use

# IMPORTANT: Email Setup Instructions

## ⚠️ You MUST configure email credentials before the contact form will work!

### Step-by-Step Setup:

1. **Go to your Google Account settings:**
   - Visit: https://myaccount.google.com/security
   - Enable **2-Step Verification** if not already enabled

2. **Create an App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Click "Create" or "Select app"
   - Choose **Mail** and **Other (Custom name)**
   - Name it: "Under Buret Server"
   - Google will show you a 16-character password (like: `abcd efgh ijkl mnop`)
   - **Copy this password** - you won't see it again!

3. **Update the .env file:**
   - Open the `.env` file in the root of this project
   - Replace the placeholder values:

   ```
   EMAIL_USER=your-gmail-address@gmail.com
   EMAIL_PASSWORD=abcdefghijklmnop   (16 characters, no spaces)
   PORT=3001
   ```

4. **Restart the server:**
   - Stop the server (Ctrl+C in the terminal)
   - Run: `cd server && node index.js`

### Current Status:

✅ Server is running on port 3001
✅ Frontend is running on port 5173
❌ Email credentials NOT configured (using placeholders)

### To Test:

1. Configure the `.env` file with your credentials
2. Restart the server
3. Go to http://localhost:5173
4. Scroll to the contact form
5. Fill it out and submit
6. You should receive an email at mathiasschmidtke56@gmail.com
7. The sender should also receive a confirmation email

### Troubleshooting:

**"Invalid login" error:**

- Make sure you're using the App Password, not your regular Gmail password
- Make sure there are no spaces in the password in the .env file

**"Connection refused" error:**

- The server might not be running
- Run: `cd server && node index.js`

**No email received:**

- Check the server terminal for error messages
- Verify the email address is correct in server/index.js
- Check spam folder

### Need Help?

See the detailed documentation in:

- `server/README.md` for server setup
- `README.md` for general project info

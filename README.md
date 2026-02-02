# Under Buret - Nightclub Website

A modern, responsive website for Under Buret nightclub in Aalborg, Denmark, featuring event listings, gallery, and a working contact form with email functionality.

## Features

- 🎨 Modern, dark-themed design with gradient accents
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎵 Event calendar with upcoming shows
- 🖼️ Image gallery
- 📧 Working contact form that sends emails
- 🇩🇰 Danish language throughout
- ⚡ Smooth animations and scroll effects

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- pnpm (or npm)
- A Gmail account for sending emails

### Installation

1. **Install frontend dependencies:**

   ```bash
   pnpm install
   ```

2. **Install server dependencies:**

   ```bash
   cd server
   npm install
   cd ..
   ```

3. **Configure email settings:**
   - Create an App Password for Gmail at https://myaccount.google.com/apppasswords
   - Update the `.env` file in the root directory:
     ```
     EMAIL_USER=your-email@gmail.com
     EMAIL_PASSWORD=your-16-character-app-password
     PORT=3001
     ```

### Running the Application

You need to run both the frontend and backend servers:

**Terminal 1 - Frontend:**

```bash
pnpm dev
```

**Terminal 2 - Backend:**

```bash
pnpm server
```

Or alternatively:

```bash
cd server && npm run dev
```

The website will be available at:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Project Structure

```
under-baren/
├── src/
│   ├── App.tsx         # Main React component
│   ├── App.css         # Styles
│   ├── main.tsx        # React entry point
│   └── index.css       # Global styles
├── server/
│   ├── index.js        # Express server with email API
│   ├── package.json    # Server dependencies
│   └── README.md       # Server-specific documentation
├── public/             # Static assets
├── .env                # Environment variables (not in git)
└── package.json        # Frontend dependencies
```

## Contact Form Setup

The contact form sends emails to `mathiasschmidtke56@gmail.com`. To change this:

1. Open `server/index.js`
2. Find line with `to: 'mathiasschmidtke56@gmail.com'`
3. Change to your desired email address

## Email Configuration

The server uses Gmail by default. For detailed setup instructions, see [server/README.md](server/README.md).

### Quick Gmail Setup:

1. Enable 2-Step Verification on your Google Account
2. Go to https://myaccount.google.com/apppasswords
3. Create an App Password for "Mail" → "Other (Custom name)"
4. Use that password in your `.env` file

## API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check

## Technologies Used

- **Frontend:** React 19, TypeScript, Vite
- **Backend:** Node.js, Express.js, Nodemailer

## Troubleshooting

**Contact form not working?**

- Make sure the backend server is running on port 3001
- Check that your `.env` file is configured correctly
- Verify your Gmail App Password is correct

For more help, see [server/README.md](server/README.md)
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```

# 📬 FormTester - Contact Form with Submission Logging

A simple, easy-to-use contact form website with automatic submission logging and an admin dashboard. Perfect for testing automated form-filling scripts!

## ✨ Features

- **Clean Contact Form**: Simple, responsive contact form with validation
- **Automatic Logging**: All submissions are automatically saved to `submissions.json`
- **Admin Dashboard**: View all submissions in a beautiful dashboard
- **Real-time Console Logs**: See submissions in the terminal as they happen
- **API Endpoints**: RESTful API for programmatic access
- **Script-Friendly**: No CAPTCHA or complex validation - perfect for automation
- **Easy Proof**: Multiple ways to verify form submissions

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### 3. Access the Website

- **Contact Form**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin.html

## 📁 Project Structure

```
FormTester/
├── server.js              # Express server with API endpoints
├── package.json           # Node.js dependencies
├── submissions.json       # Auto-generated submission log
├── test-script.js         # Example auto-fill script
├── public/
│   ├── index.html        # Contact form page
│   ├── admin.html        # Admin dashboard
│   └── style.css         # Styling
└── README.md             # This file
```

## 🔌 API Endpoints

### Submit Form
```
POST /api/submit
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Test Subject",
  "message": "Test message"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Form submitted successfully!",
  "submissionId": "1234567890"
}
```

### Get All Submissions
```
GET /api/submissions
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "submissions": [...]
}
```

### Get Single Submission
```
GET /api/submissions/:id
```

### Clear All Submissions
```
DELETE /api/submissions
```

## 🤖 Auto-Fill Testing

Use the included `test-script.js` to automatically fill and submit the form:

```bash
node test-script.js
```

### Customize the Test Script

Edit `test-script.js` to:
- Change the server URL (for remote testing)
- Modify form data
- Run multiple submissions
- Add delays between submissions

Example:
```javascript
const formData = {
  name: 'Your Name',
  email: 'your.email@example.com',
  subject: 'Your Subject',
  message: 'Your message here'
};

await submitForm(formData);
```

## 📊 Viewing Submissions

### Method 1: Admin Dashboard
Visit `http://localhost:3000/admin.html` to see all submissions in a beautiful interface.

Features:
- View all submissions with timestamps
- Auto-refresh every 10 seconds
- Export submissions as JSON
- Clear all submissions

### Method 2: Console Logs
Watch the terminal where the server is running. Each submission is logged in real-time:

```
✅ NEW FORM SUBMISSION RECEIVED:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ID: 1234567890
Name: John Doe
Email: john@example.com
Subject: Test Subject
Message: Test message
Time: 12/1/2024, 3:45:30 PM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Method 3: JSON File
Check the `submissions.json` file directly. It contains all submissions in JSON format:

```json
[
  {
    "id": "1234567890",
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Test Subject",
    "message": "Test message",
    "timestamp": "2024-12-01T15:45:30.123Z",
    "date": "12/1/2024, 3:45:30 PM"
  }
]
```

## 🌐 Hosting Options

### Option 1: Local Network
Run on your local network and access from other devices:

1. Find your local IP address:
   ```bash
   # Linux/Mac
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. Access from other devices: `http://YOUR_IP:3000`

### Option 2: Cloud Hosting

Deploy to any Node.js hosting platform:

**Heroku:**
```bash
heroku create your-app-name
git push heroku main
```

**Railway:**
1. Connect your GitHub repo
2. Deploy automatically

**Render:**
1. Connect your GitHub repo
2. Set build command: `npm install`
3. Set start command: `npm start`

**Vercel/Netlify:**
These work but require serverless function setup.

### Option 3: ngrok (Quick Testing)
Expose your local server to the internet:

```bash
# Install ngrok
npm install -g ngrok

# Start your server
npm start

# In another terminal, expose it
ngrok http 3000
```

You'll get a public URL like: `https://abc123.ngrok.io`

## 🔧 Configuration

### Change Port
Edit `server.js`:
```javascript
const PORT = process.env.PORT || 3000; // Change 3000 to your port
```

Or set environment variable:
```bash
PORT=8080 npm start
```

### Enable CORS for Specific Domains
Edit `server.js`:
```javascript
app.use(cors({
  origin: 'https://your-domain.com'
}));
```

## 🛠️ Development

Run with auto-reload:
```bash
npm run dev
```

This uses `nodemon` to automatically restart the server when files change.

## 📝 Form Fields

The contact form includes:
- **Name** (required)
- **Email** (required)
- **Subject** (optional)
- **Message** (required)

All fields are validated on both client and server side.

## 🔒 Security Notes

This is a simple form for testing purposes. For production use, consider adding:
- Rate limiting
- CAPTCHA
- Input sanitization
- Email verification
- Spam protection
- HTTPS/SSL

## 🐛 Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Run: `lsof -i :3000` (Mac/Linux) or `netstat -ano | findstr :3000` (Windows)
- Kill the process or change the port

### Can't access from another device
- Make sure both devices are on the same network
- Check firewall settings
- Use your local IP address, not `localhost`

### Submissions not saving
- Check file permissions for `submissions.json`
- Ensure the server has write access to the directory

### Test script fails
- Make sure the server is running
- Check the SERVER_URL in `test-script.js`
- Verify network connectivity

## 📄 License

ISC

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Happy Testing! 🎉**

# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

The server will start at: **http://localhost:3000**

### Step 3: Test It!

**Option A: Use the Web Interface**
- Open your browser and go to: http://localhost:3000
- Fill out the form and submit
- Check the admin dashboard: http://localhost:3000/admin.html

**Option B: Use the Auto-Fill Script**
```bash
node test-script.js
```

## 📊 How to See Proof of Submissions

### Method 1: Admin Dashboard (Easiest)
Visit: **http://localhost:3000/admin.html**
- See all submissions in real-time
- Auto-refreshes every 10 seconds
- Export submissions as JSON
- Clear all submissions

### Method 2: Server Console (Real-time)
Watch the terminal where you ran `npm start`. You'll see:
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

### Method 3: JSON File (Permanent Record)
Open `submissions.json` to see all submissions stored permanently.

## 🤖 Auto-Fill from Another Device

### 1. Find Your Local IP Address

**On Linux/Mac:**
```bash
hostname -I | awk '{print $1}'
```

**On Windows:**
```bash
ipconfig
```
Look for "IPv4 Address"

### 2. Update the Test Script

Edit `test-script.js` and change:
```javascript
const SERVER_URL = 'http://localhost:3000';
```

To:
```javascript
const SERVER_URL = 'http://YOUR_IP_ADDRESS:3000';
```

Example: `http://192.168.1.100:3000`

### 3. Run from Another Device

Copy `test-script.js` to your other device and run:
```bash
node test-script.js
```

## 🌐 Hosting Online

### Quick Option: ngrok (Instant Public URL)

1. Install ngrok:
```bash
npm install -g ngrok
```

2. Start your server:
```bash
npm start
```

3. In another terminal, expose it:
```bash
ngrok http 3000
```

4. You'll get a public URL like: `https://abc123.ngrok.io`

5. Update your test script to use this URL!

### Production Hosting

Deploy to:
- **Railway**: Free, easy deployment
- **Render**: Free tier available
- **Heroku**: Classic choice
- **Vercel/Netlify**: Requires serverless setup

See README.md for detailed hosting instructions.

## 🔧 Customization

### Change the Port
```bash
PORT=8080 npm start
```

### Add More Form Fields
Edit `public/index.html` and `server.js`

### Customize Styling
Edit `public/style.css`

## 📝 API Usage

### Submit a Form Programmatically

**Using curl:**
```bash
curl -X POST http://localhost:3000/api/submit \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Test",
    "message": "Hello!"
  }'
```

**Using JavaScript (fetch):**
```javascript
fetch('http://localhost:3000/api/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    subject: 'Test',
    message: 'Hello!'
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

**Using Python:**
```python
import requests

data = {
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Test",
    "message": "Hello!"
}

response = requests.post('http://localhost:3000/api/submit', json=data)
print(response.json())
```

## ❓ Troubleshooting

**Port already in use?**
```bash
# Change the port
PORT=8080 npm start
```

**Can't access from another device?**
- Make sure both devices are on the same network
- Check firewall settings
- Use your IP address, not "localhost"

**Need help?**
Check the full README.md for more details!

---

**You're all set! Happy testing! 🎉**

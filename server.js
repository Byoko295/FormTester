const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const SUBMISSIONS_FILE = path.join(__dirname, 'submissions.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Initialize submissions file if it doesn't exist
if (!fs.existsSync(SUBMISSIONS_FILE)) {
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([], null, 2));
}

// Helper function to read submissions
function readSubmissions() {
  try {
    const data = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading submissions:', error);
    return [];
  }
}

// Helper function to write submissions
function writeSubmissions(submissions) {
  try {
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing submissions:', error);
    return false;
  }
}

// POST endpoint to handle form submissions
app.post('/api/submit', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate required fields
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required fields'
    });
  }

  // Create submission object
  const submission = {
    id: Date.now().toString(),
    name,
    email,
    subject: subject || 'No subject',
    message,
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleString()
  };

  // Read existing submissions
  const submissions = readSubmissions();

  // Add new submission
  submissions.push(submission);

  // Write back to file
  if (writeSubmissions(submissions)) {
    console.log('\n✅ NEW FORM SUBMISSION RECEIVED:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`ID: ${submission.id}`);
    console.log(`Name: ${submission.name}`);
    console.log(`Email: ${submission.email}`);
    console.log(`Subject: ${submission.subject}`);
    console.log(`Message: ${submission.message}`);
    console.log(`Time: ${submission.date}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    res.json({
      success: true,
      message: 'Form submitted successfully!',
      submissionId: submission.id
    });
  } else {
    res.status(500).json({
      success: false,
      error: 'Failed to save submission'
    });
  }
});

// GET endpoint to retrieve all submissions (for admin page)
app.get('/api/submissions', (req, res) => {
  const submissions = readSubmissions();
  res.json({
    success: true,
    count: submissions.length,
    submissions: submissions.reverse() // Most recent first
  });
});

// GET endpoint to retrieve a specific submission by ID
app.get('/api/submissions/:id', (req, res) => {
  const submissions = readSubmissions();
  const submission = submissions.find(s => s.id === req.params.id);

  if (submission) {
    res.json({
      success: true,
      submission
    });
  } else {
    res.status(404).json({
      success: false,
      error: 'Submission not found'
    });
  }
});

// DELETE endpoint to clear all submissions (for testing)
app.delete('/api/submissions', (req, res) => {
  if (writeSubmissions([])) {
    console.log('🗑️  All submissions cleared');
    res.json({
      success: true,
      message: 'All submissions cleared'
    });
  } else {
    res.status(500).json({
      success: false,
      error: 'Failed to clear submissions'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log('\n🚀 FormTester Server Started!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📝 Contact Form: http://localhost:${PORT}`);
  console.log(`📊 Admin Dashboard: http://localhost:${PORT}/admin.html`);
  console.log(`🔌 API Endpoint: http://localhost:${PORT}/api/submit`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log('Waiting for form submissions...\n');
});

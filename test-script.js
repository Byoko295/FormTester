/**
 * Test Script for Auto-Filling Contact Form
 * 
 * This script demonstrates how to automatically submit the contact form
 * from another device or script. You can run this with Node.js.
 * 
 * Usage:
 *   node test-script.js
 * 
 * Or modify the SERVER_URL to point to your hosted website.
 */

const SERVER_URL = 'http://localhost:3000'; // Change this to your hosted URL

async function submitForm(formData) {
  try {
    console.log('\n🚀 Submitting form...');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Data:', JSON.stringify(formData, null, 2));
    
    const response = await fetch(`${SERVER_URL}/api/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (result.success) {
      console.log('\n✅ SUCCESS!');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log(`Submission ID: ${result.submissionId}`);
      console.log(`Message: ${result.message}`);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      return result;
    } else {
      console.error('\n❌ ERROR!');
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error(`Error: ${result.error}`);
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      return null;
    }
  } catch (error) {
    console.error('\n❌ NETWORK ERROR!');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('Error:', error.message);
    console.error('Make sure the server is running!');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    return null;
  }
}

// Example 1: Single submission
async function testSingleSubmission() {
  const formData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    subject: 'Test Submission',
    message: 'This is an automated test message from the test script.'
  };

  await submitForm(formData);
}

// Example 2: Multiple submissions
async function testMultipleSubmissions() {
  const submissions = [
    {
      name: 'Alice Smith',
      email: 'alice@example.com',
      subject: 'Question about services',
      message: 'I would like to know more about your services.'
    },
    {
      name: 'Bob Johnson',
      email: 'bob@example.com',
      subject: 'Feedback',
      message: 'Great website! Very easy to use.'
    },
    {
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      subject: 'Support Request',
      message: 'I need help with my account.'
    }
  ];

  console.log(`\n📝 Submitting ${submissions.length} forms...\n`);

  for (let i = 0; i < submissions.length; i++) {
    console.log(`\n[${i + 1}/${submissions.length}]`);
    await submitForm(submissions[i]);
    
    // Wait 1 second between submissions
    if (i < submissions.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  console.log('\n✨ All submissions completed!\n');
}

// Example 3: Continuous submission (for stress testing)
async function testContinuousSubmission(count = 5, delayMs = 2000) {
  console.log(`\n🔄 Starting continuous submission (${count} times, ${delayMs}ms delay)...\n`);

  for (let i = 1; i <= count; i++) {
    const formData = {
      name: `Test User ${i}`,
      email: `testuser${i}@example.com`,
      subject: `Automated Test #${i}`,
      message: `This is automated test message number ${i}. Timestamp: ${new Date().toISOString()}`
    };

    console.log(`\n[${i}/${count}]`);
    await submitForm(formData);

    if (i < count) {
      console.log(`⏳ Waiting ${delayMs}ms before next submission...\n`);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }

  console.log('\n✨ Continuous submission test completed!\n');
}

// Main execution
async function main() {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║   FormTester - Auto-Fill Test Script  ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log(`Server URL: ${SERVER_URL}\n`);

  // Choose which test to run:
  
  // Option 1: Single submission
  await testSingleSubmission();

  // Option 2: Multiple submissions (uncomment to use)
  // await testMultipleSubmissions();

  // Option 3: Continuous submission (uncomment to use)
  // await testContinuousSubmission(5, 2000); // 5 submissions, 2 seconds apart

  console.log('✅ Test script finished!\n');
}

// Run the script
main();

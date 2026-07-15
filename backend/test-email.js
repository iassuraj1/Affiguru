require('dotenv').config();
const { sendEmail } = require('./utils/mailer');

async function testEmail() {
  console.log('Testing email sender with:');
  console.log('User:', process.env.EMAIL_USER);
  console.log('Pass:', process.env.EMAIL_PASS ? '***' : 'missing');
  
  const result = await sendEmail({
    to: process.env.ADMIN_EMAIL,
    subject: 'Affiguru System Testing',
    html: '<p>This is a test email format.</p>'
  });
  
  console.log('Result:', result);
  process.exit(result.success ? 0 : 1);
}

testEmail();

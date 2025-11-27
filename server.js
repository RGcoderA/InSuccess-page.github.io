const express = require('express');
const fs = require('fs');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// --- CONFIGURATION ---

// 1. THE RECIPIENT (This is you)
// This is where the file will be sent. No password needed here.
const RECEIVER_EMAIL = 'rfbfirebuster21@gmail.com'; 

// 2. THE SENDER (The Bot)
// You MUST provide an account here to "send" the email. 
// This acts as the postman. It can be the same as your email or a dummy account.
const SENDER_EMAIL = 'put-sender-email-here@gmail.com'; 
const SENDER_PASSWORD = 'put-sender-app-password-here'; 

const CSV_FILE = 'user_data.csv';

// Setup Email Transporter (The mechanism that sends the mail)
const transporter = nodemailer.createTransport({
    service: 'gmail', 
    auth: {
        user: SENDER_EMAIL,    // The bot logs in here...
        pass: SENDER_PASSWORD  // ...using this password
    }
});

// Route to handle login data
app.post('/collect-data', (req, res) => {
    const { email } = req.body;
    const timestamp = new Date().toISOString();

    console.log(`Received data: ${email} at ${timestamp}`);

    // 1. Prepare CSV Data
    const fileExists = fs.existsSync(CSV_FILE);
    const csvLine = `${timestamp},${email}\n`;
    
    if (!fileExists) {
        fs.writeFileSync(CSV_FILE, 'Timestamp,Email\n');
    }

    // 2. Append to CSV file locally
    fs.appendFile(CSV_FILE, csvLine, (err) => {
        if (err) {
            console.error('Error writing to file', err);
            return res.status(500).json({ status: 'error', message: 'Failed to save data' });
        }

        // 3. Send Email
        const mailOptions = {
            from: SENDER_EMAIL,    // Sent FROM the bot
            to: RECEIVER_EMAIL,    // Sent TO you (rfbfirebuster21@gmail.com)
            subject: 'New User Information - Document File Attached',
            text: `A new user has submitted their information.\n\nUser Email: ${email}\nTimestamp: ${timestamp}\n\nThe complete user database is attached as a document file (CSV).`,
            attachments: [
                {
                    filename: 'user_data.csv',
                    path: `./${CSV_FILE}`
                }
            ]
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending email:', error);
                return res.json({ status: 'success', message: 'Data saved, but email failed (Check sender credentials).' });
            } else {
                console.log('Email sent: ' + info.response);
                return res.json({ status: 'success', message: 'Data saved and emailed!' });
            }
        });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});
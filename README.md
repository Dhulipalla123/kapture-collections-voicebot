Maya Collections Voicebot
Project Overview

Maya Collections Voicebot is a voice-based customer collections assistant designed to help customers with account verification, promise-to-pay requests, and payment-link requests.

The project uses a Vapi voice assistant connected to a Node.js/Express mock backend through API requests.

Features
Customer identity verification
Verification using customer name and last 4 digits
Promise-to-pay recording
Payment link generation
REST API integration
Public API access using ngrok
Voice interaction through Vapi
Technologies Used
Node.js
Express.js
JavaScript
Vapi
ngrok
REST APIs
Project Structure
kapture-collections-voicebot/
│
├── README.md
│
└── mock-server/
    ├── .gitignore
    ├── package.json
    └── server.js
Backend Setup

Open a terminal in the mock-server folder.

Install the dependencies:

npm install

Start the server:

node server.js

The server runs on:

http://localhost:3000
API Endpoints
1. Verify Customer

POST

/verify-customer

Example request:

{
  "customerName": "Rahul Sharma",
  "last4": "1234"
}

Successful response:

{
  "verified": true,
  "customerName": "Rahul Sharma"
}
2. Log Promise to Pay

POST

/log-promise-to-pay

Example request:

{
  "customerId": "12345",
  "amount": 5000,
  "paymentDate": "2026-08-20"
}

The API returns a generated Promise-to-Pay ID.

3. Send Payment Link

POST

/send-payment-link

Example request:

{
  "customerId": "12345",
  "phoneNumber": "9876543210"
}

The API returns a payment link.

ngrok Setup

After starting the Node.js server on port 3000, expose the local server using ngrok:

ngrok http 3000

ngrok provides a public HTTPS URL that can be configured in the Vapi API Request tool.

Example:

https://your-ngrok-url.ngrok-free.dev
Vapi Configuration

The Vapi assistant uses an API Request tool to communicate with the Express backend.

The API request should point to the public ngrok URL and the appropriate endpoint.

For example:

https://your-ngrok-url.ngrok-free.dev/verify-customer

The backend receives the request, processes the customer information, and returns a JSON response to Vapi.

Customer Verification Flow
Customer
   ↓
Vapi Voice Assistant
   ↓
Collect customer name
   ↓
Collect last 4 digits
   ↓
Vapi API Request Tool
   ↓
ngrok
   ↓
Node.js / Express Server
   ↓
/verify-customer
   ↓
JSON Response
   ↓
Vapi Assistant
   ↓
Customer
Important Notes

This project uses a mock backend for demonstration purposes.

The customer verification data is currently hardcoded for testing:

Customer Name: Rahul Sharma
Last 4 digits: 1234

No real customer financial information should be used with this demo.

Author

Dhulipalla Vasanth
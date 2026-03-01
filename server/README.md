# Backend Server Setup

This backend server handles contact form submissions and stores them in MongoDB.

## Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

## MongoDB Setup

### Option 1: Local MongoDB
1. Install MongoDB locally from https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. The default connection string in `.env` will work: `mongodb://localhost:27017/portfolio`

### Option 2: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (Free tier is available)
4. Click "Connect" and choose "Connect your application"
5. Copy the connection string
6. Update the `.env` file with your connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```
Replace `username` and `password` with your MongoDB credentials.

## Running the Server

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### POST /api/contact
Saves a contact form submission to MongoDB.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Hello, I'd like to discuss..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully!"
}
```

### GET /api/contacts
Retrieves all contact submissions (for viewing).

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Project Inquiry",
      "message": "Hello...",
      "createdAt": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

## Viewing Submissions

To view all contact form submissions, visit:
`http://localhost:5000/api/contacts`

Or use a tool like Postman or MongoDB Compass to view the database directly.

## Running Both Frontend and Backend

You need two terminal windows:

**Terminal 1 (Frontend):**
```bash
npm run dev
```

**Terminal 2 (Backend):**
```bash
cd server
npm run dev
```

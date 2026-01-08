# Chat Application

A real-time chat application built with Node.js, Express, Socket.IO, MongoDB, and React. This full-stack application allows users to register, login, create conversations, and send messages in real-time.

## Features

- User authentication (register/login)
- Real-time messaging with Socket.IO
- Conversation management
- Responsive UI with TailwindCSS
- JWT-based authentication
- Password hashing with bcrypt

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (version 16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or pnpm (package manager)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd chat-application
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   # or
   pnpm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   # or
   pnpm install
   ```

## Environment Setup

1. Create a `.env` file in the `backend` directory with the following variables:
   ```
   MONGO_URI=mongodb://localhost:27017/chatapp
   # or for MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/chatapp

   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```

2. Ensure MongoDB is running locally or update the `MONGO_URI` to point to your MongoDB instance.

## Running the Application

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

2. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (default Vite port).

3. Open your browser and navigate to `http://localhost:5173` to access the application.

## Usage

1. **Registration**: Create a new account by providing a username, email, and password.
2. **Login**: Log in with your credentials to access the chat interface.
3. **Create Conversation**: Start a new conversation with another user.
4. **Send Messages**: Type and send messages in real-time within conversations.
5. **Real-time Updates**: Messages appear instantly for all participants in the conversation.

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID

### Conversations
- `GET /conversations` - Get user's conversations
- `POST /conversations` - Create a new conversation
- `GET /conversations/:id` - Get conversation by ID

### Messages
- `GET /messages/:conversationId` - Get messages for a conversation
- `POST /messages` - Send a new message

## Technologies Used

- **Backend**:
  - Node.js
  - Express.js
  - Socket.IO
  - MongoDB with Mongoose
  - JWT for authentication
  - bcryptjs for password hashing

- **Frontend**:
  - React
  - Vite
  - TailwindCSS
  - Socket.IO client
  - React Router DOM
  - Axios for HTTP requests

## Project Structure

```
chat-application/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── ...
│   ├── package.json
│   ├── vite.config.js
│   └── ...
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

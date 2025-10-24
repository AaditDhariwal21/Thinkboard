# ThinkBoard - MERN Stack Note-Taking App

A full-stack note-taking application built with MongoDB, Express.js, React, and Node.js. Features user authentication, CRUD operations for notes, and a modern, responsive UI.

## Features

- 🔐 **User Authentication**: Secure login and registration with JWT tokens
- 📝 **Note Management**: Create, read, update, and delete notes
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS and DaisyUI
- 🔒 **Protected Routes**: Secure access to authenticated features
- ⚡ **Real-time Updates**: Instant UI updates with React state management
- 🛡️ **Rate Limiting**: Backend protection against abuse
- 📱 **Responsive Design**: Works perfectly on desktop and mobile

## Tech Stack

### Frontend
- React 19
- React Router
- Tailwind CSS
- DaisyUI
- Lucide React (Icons)
- Axios (HTTP Client)
- React Hot Toast (Notifications)

### Backend
- Node.js
- Express.js
- MongoDB
- JWT (Authentication)
- bcryptjs (Password Hashing)
- CORS (Cross-Origin Resource Sharing)

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MERN
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   
   Create a `.env` file in the `backend` directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/thinkboard
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=30d
   PORT=5001
   ```

5. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```

6. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5001

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user

### Notes (Protected Routes)
- `GET /api/notes` - Get all notes for authenticated user
- `POST /api/notes` - Create a new note
- `GET /api/notes/:id` - Get a specific note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

## Project Structure

```
MERN/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── upstash.js
│   │   ├── controllers/
│   │   │   ├── notesControllers.js
│   │   │   └── usersController.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   └── rateLimiter.js
│   │   ├── models/
│   │   │   ├── Note.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── notesRoutes.js
│   │   │   └── userRoutes.js
│   │   └── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── NoteCard.jsx
│   │   │   ├── NotesNotFound.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── RateLimitedUI.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── lib/
│   │   │   ├── axios.js
│   │   │   └── utils.js
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── CreatePage.jsx
│   │   │   ├── NoteDetailPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── LandingPage.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Features Overview

### Authentication System
- Secure user registration and login
- JWT token-based authentication
- Automatic token refresh and logout
- Protected routes for authenticated users

### Note Management
- Create, read, update, and delete notes
- User-specific note isolation
- Real-time UI updates
- Responsive note cards

### Security Features
- Password hashing with bcrypt
- JWT token expiration
- Rate limiting on API endpoints
- CORS protection
- Input validation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

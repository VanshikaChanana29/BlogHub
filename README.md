# BlogHub - A Simple Blogging Platform

BlogHub is a full-stack MERN application that allows users to register, login, create blog posts, view blogs, and manage their own posts.

## Features

### User Authentication
- Register with name, email, and password
- Login with email and password
- JWT-based authentication
- Protected routes for authenticated users

### Blog Management
- Create new blog posts with title and content
- View all blog posts on the home page
- View detailed blog post on a separate page
- Edit your own blog posts
- Delete your own blog posts

### User Profile
- View your profile information
- See a list of your authored posts

## Tech Stack

### Frontend
- React.js (with functional components and hooks)
- React Router for navigation
- Context API for state management
- Tailwind CSS for styling

### Backend
- Node.js
- Express.js
- JSON file-based database (alternative to MongoDB)
- JWT for authentication

## API Endpoints

### Auth APIs
- `POST /api/auth/register` - Register a user
- `POST /api/auth/login` - Login and get token
- `POST /api/auth/logout` - Logout and remove token

### Blog APIs
- `GET /api/blogs` - Fetch all blogs
- `GET /api/blogs/:id` - Fetch blog by ID
- `POST /api/blogs` - Create a new blog post
- `PUT /api/blogs/:id` - Update blog post (author only)
- `DELETE /api/blogs/:id` - Delete blog post (author only)

### User APIs
- `GET /api/users/me` - Get current user's profile

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository
```
git clone https://github.com/yourusername/bloghub.git
cd bloghub
```

2. Install server dependencies
```
cd server
npm install
```

3. Set up environment variables
Create a `.env` file in the server directory with the following content:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key
```

4. Install client dependencies
```
cd ../client
npm install
```

### Running the Application

1. Start the server
```
cd server
npm run dev
```

2. Start the client (in a separate terminal)
```
cd client
npm start
```

3. Access the application
Open your browser and navigate to `http://localhost:3000`

## Notes

- For demonstration purposes, authentication checks have been removed to allow anyone to create, edit, and delete blogs without logging in.
- A JSON file-based database is used instead of MongoDB for simplicity.
- Dummy blog data is included for demonstration.
# Personal Portfolio Generator

A modern full-stack web application for creating and managing personal portfolios with dynamic content management.

## Tech Stack

- **MongoDB** - NoSQL database for storing user profiles, events, and application data
- **Express.js** - Backend framework for building RESTful APIs and server-side logic
- **React** - Frontend library for building interactive user interfaces
- **Vite** - Modern build tool for fast development and optimized production builds
- **Node.js** - JavaScript runtime environment for server-side development

*Note: This project uses modern versions of React, Express, and Mongoose, avoiding deprecated libraries and outdated methods for enhanced stability and security.*

## Features

- Dynamic portfolio creation and customization
- User authentication and profile management
- Responsive design for all devices
- Real-time content updates
- Modern UI/UX with React components

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/Personal_Portfolio_Generator.git
cd Personal_Portfolio_Generator
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:
```bash
# Backend (.env)
MONGODB_URI=mongodb://localhost:27017/portfolio_db
JWT_SECRET=your_jwt_secret
PORT=5000

# Frontend (.env)
VITE_API_URL=http://localhost:5000/api
```

## Usage

1. Start MongoDB service
2. Run backend server:
```bash
cd backend
npm run dev
```

3. Run frontend development server:
```bash
cd frontend
npm run dev
```

4. Open http://localhost:3000 in your browser

## Project Structure

```
Personal_Portfolio_Generator/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── frontend/
│   ├── src/
│   ├── public/
│   └── vite.config.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License
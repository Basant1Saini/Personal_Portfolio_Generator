# Personal Portfolio Generator

A modern full-stack web application for creating and managing personal portfolios with dynamic content management. Built with the MERN stack, this application allows users to create professional portfolios with customizable themes, project showcases, and real-time content management.

## 🌟 Overview

The Personal Portfolio Generator empowers users to create stunning, responsive portfolios without coding knowledge. Features include drag-and-drop content management, multiple theme options, SEO optimization, and social media integration.

## Tech Stack

- **MongoDB** - NoSQL database for storing user profiles, events, and application data
- **Express.js** - Backend framework for building RESTful APIs and server-side logic
- **React** - Frontend library for building interactive user interfaces
- **Vite** - Modern build tool for fast development and optimized production builds
- **Node.js** - JavaScript runtime environment for server-side development

*Note: This project uses modern versions of React, Express, and Mongoose, avoiding deprecated libraries and outdated methods for enhanced stability and security.*

## ✨ Features

### Core Features
- **Dynamic Portfolio Creation** - Build portfolios with customizable sections and layouts
- **User Authentication** - Secure JWT-based authentication with role management
- **Responsive Design** - Mobile-first approach ensuring compatibility across all devices
- **Real-time Updates** - Live content editing and instant preview
- **Theme Customization** - Multiple pre-built themes with custom color schemes

### Advanced Features
- **Project Management** - Add, edit, and organize portfolio projects with media support
- **Contact Forms** - Integrated contact forms with email notifications
- **SEO Optimization** - Meta tags, structured data, and sitemap generation
- **Social Media Integration** - Connect and display social media profiles
- **Analytics Dashboard** - Track portfolio views and visitor engagement
- **Export Options** - Download portfolio as PDF or static HTML

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v6.0 or higher) - [Installation guide](https://docs.mongodb.com/manual/installation/)
- **npm** (v8.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** - For version control

### System Requirements
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 1GB free space
- **OS**: Windows 10+, macOS 10.15+, or Linux Ubuntu 18.04+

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

**Backend (.env)**
```bash
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/portfolio_db
MONGODB_TEST_URI=mongodb://localhost:27017/portfolio_test_db

# Authentication
JWT_SECRET=your_super_secure_jwt_secret_key_here
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_refresh_token_secret

# Server Configuration
PORT=5000
NODE_ENV=development

# Email Configuration (for contact forms)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# CORS
CLIENT_URL=http://localhost:3000
```

**Frontend (.env)**
```bash
# API Configuration
VITE_API_URL=http://localhost:5000/api
VITE_API_TIMEOUT=10000

# App Configuration
VITE_APP_NAME=Portfolio Generator
VITE_APP_VERSION=1.0.0

# Features
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PWA=true
```

## 🚀 Usage

### Development Mode

1. **Start MongoDB service:**
```bash
# macOS (using Homebrew)
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

2. **Start the backend server:**
```bash
cd backend
npm run dev
# Server will start on http://localhost:5000
```

3. **Start the frontend development server:**
```bash
cd frontend
npm run dev
# Application will open at http://localhost:3000
```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - API Documentation: http://localhost:5000/api-docs

### Production Mode

1. **Build the frontend:**
```bash
cd frontend
npm run build
```

2. **Start the production server:**
```bash
cd backend
npm start
```

## 📁 Project Structure

```
Personal_Portfolio_Generator/
├── backend/                    # Express.js backend
│   ├── config/                # Database and app configuration
│   │   ├── database.js
│   │   └── config.js
│   ├── controllers/           # Route controllers
│   │   ├── authController.js
│   │   ├── portfolioController.js
│   │   └── userController.js
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/               # Mongoose schemas
│   │   ├── User.js
│   │   ├── Portfolio.js
│   │   └── Project.js
│   ├── routes/               # API routes
│   │   ├── auth.js
│   │   ├── portfolios.js
│   │   └── users.js
│   ├── utils/                # Utility functions
│   │   ├── emailService.js
│   │   └── fileUpload.js
│   ├── uploads/              # File upload directory
│   ├── tests/                # Backend tests
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Entry point
├── frontend/                  # React frontend
│   ├── public/               # Static assets
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/                  # Source code
│   │   ├── components/       # Reusable components
│   │   │   ├── common/
│   │   │   ├── forms/
│   │   │   └── layout/
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Portfolio.jsx
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API services
│   │   │   └── api.js
│   │   ├── store/            # State management
│   │   │   └── authStore.js
│   │   ├── styles/           # CSS and styling
│   │   │   ├── globals.css
│   │   │   └── components/
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx           # Main App component
│   │   └── main.jsx          # Entry point
│   ├── tests/                # Frontend tests
│   ├── .env                  # Environment variables
│   ├── package.json
│   ├── vite.config.js        # Vite configuration
│   └── tailwind.config.js    # Tailwind CSS config
├── docs/                     # Documentation
│   ├── API.md
│   └── DEPLOYMENT.md
├── .gitignore
├── docker-compose.yml        # Docker configuration
├── package.json              # Root package.json
└── README.md
```

## 🔧 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout

### Portfolio Endpoints
- `GET /api/portfolios` - Get all portfolios
- `POST /api/portfolios` - Create new portfolio
- `GET /api/portfolios/:id` - Get portfolio by ID
- `PUT /api/portfolios/:id` - Update portfolio
- `DELETE /api/portfolios/:id` - Delete portfolio

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/upload-avatar` - Upload profile picture

## 🚀 Deployment

### Using Docker

1. **Build and run with Docker Compose:**
```bash
docker-compose up --build
```

### Manual Deployment

1. **Set production environment variables**
2. **Build the frontend:**
```bash
cd frontend && npm run build
```
3. **Start the production server:**
```bash
cd backend && npm start
```

### Deployment Platforms
- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Backend**: Heroku, AWS EC2, DigitalOcean
- **Database**: MongoDB Atlas, AWS DocumentDB

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                # Run all tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage
```

### Frontend Tests
```bash
cd frontend
npm test                # Run all tests
npm run test:ui         # Run tests with UI
npm run test:e2e        # Run end-to-end tests
```

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
```bash
# Check if MongoDB is running
mongosh
# If not running, start the service
brew services start mongodb-community  # macOS
```

**Port Already in Use**
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

**CORS Issues**
- Ensure `CLIENT_URL` in backend `.env` matches frontend URL
- Check that both servers are running on correct ports

**Build Errors**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📊 Performance Optimization

- **Frontend**: Code splitting, lazy loading, image optimization
- **Backend**: Database indexing, caching with Redis, API rate limiting
- **Database**: Proper indexing, aggregation pipelines, connection pooling

## 🔒 Security Features

- JWT-based authentication with refresh tokens
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Rate limiting
- File upload restrictions
- XSS protection

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch:**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes:**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch:**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow ESLint and Prettier configurations
- Write tests for new features
- Update documentation as needed
- Use conventional commit messages

## 📝 Changelog

### v1.0.0 (Latest)
- Initial release with core portfolio features
- User authentication and authorization
- Responsive design implementation
- Basic theme customization

## 🆘 Support

- **Documentation**: Check the `/docs` folder
- **Issues**: [GitHub Issues](https://github.com/yourusername/Personal_Portfolio_Generator/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/Personal_Portfolio_Generator/discussions)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing frontend library
- Express.js community for the robust backend framework
- MongoDB team for the flexible database solution
- All contributors who help improve this project

---

**Made with ❤️ by [Your Name]**
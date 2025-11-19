# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### POST /auth/login
Login user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET /auth/me
Get current user (Protected).

### Portfolios

#### GET /portfolios
Get all public portfolios.

#### GET /portfolios/user/me
Get current user's portfolios (Protected).

#### GET /portfolios/:id
Get portfolio by ID.

#### POST /portfolios
Create new portfolio (Protected).

**Request Body:**
```json
{
  "title": "My Portfolio",
  "description": "Portfolio description",
  "theme": "modern",
  "isPublic": true,
  "sections": {
    "about": {
      "enabled": true,
      "content": "About me content"
    },
    "skills": {
      "enabled": true,
      "items": ["JavaScript", "React", "Node.js"]
    }
  }
}
```

#### PUT /portfolios/:id
Update portfolio (Protected).

#### DELETE /portfolios/:id
Delete portfolio (Protected).

### Users

#### GET /users/profile
Get user profile (Protected).

#### PUT /users/profile
Update user profile (Protected).

#### POST /users/upload-avatar
Upload user avatar (Protected).

## Error Responses

All endpoints return errors in the following format:
```json
{
  "success": false,
  "message": "Error message"
}
```

Common HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
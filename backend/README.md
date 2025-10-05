# LegalEase Backend API

A comprehensive backend API for the LegalEase legal assistance platform with admin panel and user management.

## Features

- 🔐 **Authentication & Authorization**: JWT-based auth with role-based access control
- 👥 **User Management**: Complete user lifecycle management
- 📊 **Admin Panel**: Comprehensive dashboard with analytics
- 🤖 **AI Integration**: Support for multiple AI providers (OpenAI, Anthropic, Google AI)
- 📈 **Analytics**: Detailed analytics and reporting
- 🔒 **Security**: Rate limiting, input validation, and security headers
- 📱 **Real-time**: Socket.IO for real-time features

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Socket.IO** - Real-time communication
- **Chart.js** - Analytics visualization

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd legalease-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

5. **Run the application**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/legalease

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
SESSION_SECRET=your-super-secret-session-key-here

# Frontend URL
FRONTEND_URL=http://localhost:3000

# AI API Keys (Optional)
OPENAI_API_KEY=your-openai-api-key-here
ANTHROPIC_API_KEY=your-anthropic-api-key-here
GOOGLE_AI_API_KEY=your-google-ai-api-key-here
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/logout` - Logout

### Legal Services
- `POST /api/legal/query` - Submit legal query
- `GET /api/legal/categories` - Get legal categories
- `GET /api/legal/emergency-contacts` - Get emergency contacts
- `POST /api/legal/feedback` - Submit feedback

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/queries` - Get user queries
- `GET /api/users/stats` - Get user statistics

### Admin Panel
- `GET /api/admin/dashboard` - Get dashboard data
- `GET /api/admin/users` - Get all users
- `GET /api/admin/queries` - Get all queries
- `GET /api/admin/analytics` - Get analytics data

### Analytics
- `GET /api/analytics/overview` - Get analytics overview
- `GET /api/analytics/trends` - Get trend data
- `GET /api/analytics/categories` - Get category distribution
- `GET /api/analytics/performance` - Get performance metrics

## Database Schema

### User Model
```javascript
{
  email: String (unique, required)
  password: String (required, hashed)
  name: String (required)
  role: String (enum: user, admin, super_admin)
  isActive: Boolean (default: true)
  preferences: {
    language: String (enum: en, hi)
    theme: String (enum: light, dark, auto)
    notifications: Boolean
  }
  apiKeys: {
    openai: String
    anthropic: String
    google: String
  }
  usage: {
    totalQueries: Number
    monthlyQueries: Number
    lastQuery: Date
  }
}
```

### Query Model
```javascript
{
  userId: ObjectId (ref: User)
  query: String (required)
  category: String (enum: fraud, harassment, etc.)
  urgency: String (enum: low, medium, high, emergency)
  language: String (enum: en, hi)
  response: {
    law: String
    explanation: String
    nextSteps: [String]
    aiProvider: String
    confidence: Number
  }
  feedback: {
    rating: Number (1-5)
    comment: String
    helpful: Boolean
  }
  processingTime: Number (milliseconds)
  isResolved: Boolean
}
```

## Admin Panel

Access the admin panel at `http://localhost:5000/admin`

### Features:
- 📊 **Dashboard**: Overview of users, queries, and analytics
- 👥 **User Management**: View, edit, and manage users
- 🔍 **Query Management**: Monitor and analyze user queries
- 📈 **Analytics**: Detailed analytics and reporting
- ⚙️ **Settings**: System configuration and settings

### Default Admin Account
Create an admin user through the API or directly in the database:

```javascript
// Example admin user
{
  email: "admin@legalease.com",
  password: "admin123", // Will be hashed
  name: "Admin User",
  role: "super_admin",
  isActive: true
}
```

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Prevent abuse with request limits
- **Input Validation**: Comprehensive input validation
- **CORS Protection**: Configurable CORS settings
- **Helmet**: Security headers
- **Account Lockout**: Lock accounts after failed attempts

## Development

### Project Structure
```
backend/
├── models/           # Database models
├── routes/           # API routes
├── middleware/       # Custom middleware
├── server.js        # Main server file
├── package.json     # Dependencies
└── README.md        # Documentation
```

### Adding New Features

1. **Create Model** (if needed)
   ```javascript
   // models/NewModel.js
   const mongoose = require('mongoose');
   const newModelSchema = new mongoose.Schema({...});
   module.exports = mongoose.model('NewModel', newModelSchema);
   ```

2. **Create Routes**
   ```javascript
   // routes/newFeature.js
   const express = require('express');
   const router = express.Router();
   // Add your routes
   module.exports = router;
   ```

3. **Add to Server**
   ```javascript
   // server.js
   app.use('/api/newFeature', require('./routes/newFeature'));
   ```

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Deployment

### Using PM2
```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start server.js --name legalease-api

# Monitor
pm2 monit
```

### Using Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

## Changelog

### v1.0.0
- Initial release
- User authentication
- Admin panel
- Legal query processing
- Analytics dashboard
- Multi-AI provider support

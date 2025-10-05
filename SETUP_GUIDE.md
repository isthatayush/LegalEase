# LegalEase Complete Setup Guide

This guide will help you set up the complete LegalEase application with backend, admin panel, and frontend.

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

### 1. Backend Setup

#### Step 1: Install Dependencies
```bash
cd backend
npm install
```

#### Step 2: Environment Configuration
Create a `.env` file in the `backend` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/legalease

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
SESSION_SECRET=your-super-secret-session-key-here-make-it-long-and-random

# Frontend URL
FRONTEND_URL=http://localhost:3000

# AI API Keys (Optional - for advanced features)
OPENAI_API_KEY=your-openai-api-key-here
ANTHROPIC_API_KEY=your-anthropic-api-key-here
GOOGLE_AI_API_KEY=your-google-ai-api-key-here
```

#### Step 3: Start MongoDB
Make sure MongoDB is running on your system:

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**macOS:**
```bash
# Start MongoDB
brew services start mongodb-community
```

**Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
```

#### Step 4: Run the Backend
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The backend will be available at `http://localhost:5000`

### 2. Admin Panel Setup

The admin panel is already included in the `admin` directory. No additional setup is required.

#### Access the Admin Panel
1. Open your browser and go to `http://localhost:5000/admin`
2. You'll see the login page

#### Create an Admin User
Since this is a fresh installation, you'll need to create an admin user. You can do this in several ways:

**Option 1: Using MongoDB Compass or CLI**
```javascript
// Connect to MongoDB and run this in the legalease database
db.users.insertOne({
  email: "admin@legalease.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8K5.5K.", // "admin123"
  name: "Admin User",
  role: "super_admin",
  isActive: true,
  preferences: {
    language: "en",
    theme: "auto",
    notifications: true
  },
  createdAt: new Date(),
  updatedAt: new Date()
});
```

**Option 2: Using the API (if you have a user registration endpoint)**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@legalease.com",
    "password": "admin123",
    "name": "Admin User"
  }'
```

Then update the user role to admin in the database.

#### Login Credentials
- **Email:** admin@legalease.com
- **Password:** admin123

### 3. Frontend Integration

The existing LegalEase frontend can now be enhanced to work with the backend.

#### Update Frontend API Calls
Modify your existing `script.js` to use the backend API:

```javascript
// Example: Update the search function to use the backend
async function handleSearch() {
  const query = document.getElementById('query').value;
  
  try {
    const response = await fetch('http://localhost:5000/api/legal/query', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: JSON.stringify({
        query: query,
        category: 'general',
        urgency: 'medium'
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Display the response
      displayResponse(data.data.response);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## 🔧 Configuration

### Database Configuration

The application uses MongoDB. Make sure your MongoDB instance is running and accessible.

**Default Database:** `legalease`
**Collections:**
- `users` - User accounts and profiles
- `queries` - Legal queries and responses
- `sessions` - User sessions (if using session storage)

### Security Configuration

#### JWT Secret
Generate a strong JWT secret:
```bash
# Generate a random secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### Session Secret
Generate a strong session secret:
```bash
# Generate a random secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### AI API Configuration (Optional)

To enable advanced AI features, configure API keys:

1. **OpenAI API Key**
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create a new API key
   - Add it to your `.env` file

2. **Anthropic API Key**
   - Go to [Anthropic Console](https://console.anthropic.com/)
   - Create a new API key
   - Add it to your `.env` file

3. **Google AI API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Add it to your `.env` file

## 📊 Admin Panel Features

### Dashboard
- **Overview Statistics**: Total users, queries, active users, ratings
- **Query Trends**: Visual charts showing query patterns over time
- **Category Distribution**: Pie chart of query categories
- **Recent Activity**: Latest queries and user activities

### User Management
- **User List**: View all registered users
- **User Details**: Individual user profiles and statistics
- **Role Management**: Assign admin/super admin roles
- **User Status**: Activate/deactivate user accounts

### Query Management
- **Query List**: View all legal queries
- **Query Details**: Individual query information
- **Category Filtering**: Filter by legal categories
- **Urgency Filtering**: Filter by urgency levels
- **Search**: Search through queries

### Analytics
- **Performance Metrics**: Response times, success rates
- **AI Provider Usage**: Which AI services are being used
- **Hourly Distribution**: Query patterns throughout the day
- **User Satisfaction**: Ratings and feedback analysis

### Settings
- **General Settings**: Site configuration
- **AI Configuration**: AI provider settings
- **Security Settings**: Rate limiting, session timeouts

## 🔒 Security Features

### Authentication
- **JWT Tokens**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Account Lockout**: Lock accounts after failed attempts
- **Session Management**: Secure session handling

### Authorization
- **Role-Based Access**: User, Admin, Super Admin roles
- **Route Protection**: Protected admin routes
- **API Security**: Secure API endpoints

### Rate Limiting
- **Request Limits**: Prevent API abuse
- **User Limits**: Per-user rate limiting
- **IP Limits**: IP-based rate limiting

## 🚀 Deployment

### Production Deployment

#### 1. Environment Setup
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://your-production-mongodb-url
JWT_SECRET=your-production-jwt-secret
SESSION_SECRET=your-production-session-secret
FRONTEND_URL=https://your-frontend-domain.com
```

#### 2. Using PM2 (Recommended)
```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start server.js --name legalease-api

# Save PM2 configuration
pm2 save
pm2 startup
```

#### 3. Using Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

#### 4. Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- --grep "auth"
```

### API Testing
Use tools like Postman or curl to test the API endpoints:

```bash
# Test user registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 🔧 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running and accessible.

#### 2. JWT Secret Error
```
Error: secretOrPrivateKey must have a value
```
**Solution:** Set the JWT_SECRET in your `.env` file.

#### 3. CORS Error
```
Access to fetch at 'http://localhost:5000' from origin 'http://localhost:3000' has been blocked by CORS policy
```
**Solution:** Update the CORS configuration in `server.js` or set the correct FRONTEND_URL.

#### 4. Admin Panel Not Loading
**Solution:** 
1. Make sure the backend is running on port 5000
2. Check browser console for errors
3. Verify the admin panel files are in the correct directory

### Logs and Debugging

#### Enable Debug Logging
```bash
DEBUG=legalease:* npm run dev
```

#### Check Application Logs
```bash
# PM2 logs
pm2 logs legalease-api

# Docker logs
docker logs container-name
```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | User login | No |
| GET | `/api/auth/me` | Get current user | Yes |
| PUT | `/api/auth/profile` | Update profile | Yes |
| POST | `/api/auth/logout` | Logout | Yes |

### Legal Service Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/legal/query` | Submit legal query | Yes |
| GET | `/api/legal/categories` | Get legal categories | No |
| GET | `/api/legal/emergency-contacts` | Get emergency contacts | No |
| POST | `/api/legal/feedback` | Submit feedback | Yes |

### Admin Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/admin/dashboard` | Get dashboard data | Admin |
| GET | `/api/admin/users` | Get all users | Admin |
| GET | `/api/admin/queries` | Get all queries | Admin |
| GET | `/api/admin/analytics` | Get analytics | Admin |

## 🎯 Next Steps

1. **Customize the Application**
   - Modify the legal categories
   - Add your own legal database integration
   - Customize the AI responses

2. **Enhance Security**
   - Set up SSL certificates
   - Configure firewall rules
   - Implement additional security measures

3. **Scale the Application**
   - Set up load balancing
   - Use a production database
   - Implement caching

4. **Monitor and Maintain**
   - Set up monitoring tools
   - Regular backups
   - Performance optimization

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the logs for error messages
3. Ensure all prerequisites are installed
4. Verify your configuration settings

For additional help, create an issue in the repository or contact the development team.

---

**Happy coding! 🚀**

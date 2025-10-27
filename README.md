# ReqRes API Testing Application

A comprehensive React.js Single Page Application (SPA) for testing and interacting with the ReqRes API endpoints. This application provides a modern, user-friendly interface to explore all available API endpoints with real-time testing capabilities.

## 🚀 Features

### 📱 **User Management**
- View all users with pagination
- Get individual user details
- Create new users
- Update existing users (PUT/PATCH)
- Delete users
- Beautiful user cards with avatars

### 🔐 **Authentication**
- User login functionality
- User registration
- Pre-filled test credentials
- Token-based authentication support

### 📦 **Resource Management**
- Browse available resources
- View resource details with color coding
- Pagination support
- Visual representation of resource data

### 🧪 **API Tester**
- Interactive endpoint testing
- All HTTP methods (GET, POST, PUT, PATCH, DELETE)
- JSON request/response viewing
- Example data loading
- Real-time API execution

## 🛠️ **Technical Features**

- **Modern React.js** with functional components and hooks
- **Axios** for HTTP requests with interceptors
- **Responsive Design** with CSS Grid and Flexbox
- **Error Handling** with user-friendly messages
- **Loading States** for better UX
- **Real-time API Response** viewing
- **Beautiful UI** with gradients and animations

## 📋 **Prerequisites**

- Node.js (version 14 or higher)
- npm or yarn package manager

## 🚀 **Getting Started**

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## 📚 **API Endpoints Covered**

### Users
- `GET /api/users` - List users with pagination
- `GET /api/users/{id}` - Get single user
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `PATCH /api/users/{id}` - Partially update user
- `DELETE /api/users/{id}` - Delete user

### Authentication
- `POST /api/login` - User login
- `POST /api/register` - User registration

### Resources
- `GET /api/unknown` - List resources with pagination
- `GET /api/unknown/{id}` - Get single resource

## 🎨 **UI Components**

- **Tabbed Navigation** for easy switching between features
- **Card-based Layout** for clean data presentation
- **Form Components** with validation
- **Response Viewer** with syntax highlighting
- **Loading Indicators** and error states
- **Responsive Grid** for optimal viewing on all devices

## 🔧 **Configuration**

The application uses the ReqRes API base URL: `https://reqres.in/api`

All API calls are configured with:
- 10-second timeout
- JSON content type
- Request/response interceptors for logging
- Error handling and formatting

## 📱 **Screenshots**

The application includes:
- Modern gradient background
- Clean white cards with shadows
- Interactive buttons with hover effects
- Color-coded resource visualization
- Real-time API response display

## 🚀 **Available Scripts**

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## 🌟 **Key Features**

1. **Complete API Coverage** - All ReqRes API endpoints
2. **Interactive Testing** - Real-time API execution
3. **Modern UI/UX** - Beautiful, responsive design
4. **Error Handling** - Comprehensive error management
5. **Code Examples** - Built-in example data
6. **Response Viewing** - Full API response inspection

## 📄 **License**

This project is open source and available under the MIT License.

---

**Built with ❤️ using React.js and the ReqRes API**

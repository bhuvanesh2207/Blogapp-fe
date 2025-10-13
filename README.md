# Blog Frontend Application

<<<<<<< HEAD
A React-based blog application with secure authentication system using cookie-based sessions.

## 🔐 Authentication System Overview

This application uses **Cookie-based Session Authentication** with Spring Boot backend. The authentication flow ensures secure access to protected routes and API endpoints.

### How Authentication Works

#### 1. Login Process

```javascript
// User enters credentials and submits login form
const response = await axios.post(
  "http://localhost:8080/api/auth/login",
  { username, password },
  { withCredentials: true } // Sends cookies with request
);
```

#### 2. Session Creation (Backend)

```java
// Spring Boot creates session and stores authentication
Authentication auth = new UsernamePasswordAuthenticationToken(user, null, authorities);
SecurityContextHolder.getContext().setAuthentication(auth);

// Stores in HTTP session
session.setAttribute(
    HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
    SecurityContextHolder.getContext()
);

// Spring automatically sends JSESSIONID cookie to browser
```

#### 3. Protected Route Access

```javascript
// ProtectedRoute component checks authentication before rendering
useEffect(() => {
  const checkAuth = async () => {
    try {
      await axios.get("http://localhost:8080/api/auth/check", {
        withCredentials: true, // Sends session cookie
      });
      setIsAuth(true); // User is authenticated
    } catch (err) {
      setIsAuth(false); // User not authenticated, redirect to login
    }
  };
  checkAuth();
}, []);
```

#### 4. API Requests with Authentication

```javascript
// All protected API calls include session cookie
const response = await axios.post(
  "http://localhost:8080/api/blogs/create",
  blogData,
  { withCredentials: true } // Automatically includes session cookie
);
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.jsx           # Login form with session authentication
│   │   ├── SignUp.jsx          # User registration
│   │   └── ProtectedRoute.jsx  # Authentication guard component
│   ├── Blog/
│   │   ├── CreateBlog.jsx      # Create new blog post
│   │   ├── GetAllBlogs.jsx     # Display all blogs
│   │   ├── GetBlogById.jsx     # View specific blog
│   │   ├── UpdateBlog.jsx      # Edit blog post
│   │   ├── DeleteBlog.jsx      # Delete blog post
│   │   └── MyBlogs.jsx         # User's own blogs
│   └── Navbar.jsx              # Navigation with logout functionality
├── styles/                     # CSS files for components
├── App.js                      # Main app with protected routes
└── index.js                    # Application entry point
```

## 🔄 Authentication Flow Diagram

```
1. User Login
   ↓
2. Frontend sends credentials to backend
   ↓
3. Backend validates credentials
   ↓
4. Backend creates session with authentication
   ↓
5. Backend sends JSESSIONID cookie to browser
   ↓
6. User tries to access protected route
   ↓
7. ProtectedRoute checks authentication via /api/auth/check
   ↓
8. Backend validates session cookie
   ↓
9. If valid: Show protected content
   If invalid: Redirect to login
   ↓
10. User makes API requests with session cookie
```

## 🛡️ Security Features

### Cookie-Based Authentication

- **Session cookies** store authentication state
- **HttpOnly cookies** prevent XSS attacks
- **Secure cookies** for HTTPS environments
- **Automatic cookie handling** with `withCredentials: true`

### Route Protection

- **ProtectedRoute wrapper** guards all sensitive routes
- **Authentication check** before component rendering
- **Automatic redirect** to login for unauthenticated users
- **Session validation** on every protected API call

### Backend Integration

- **Spring Boot session management**
- **SecurityContext** stores user authentication
- **Session persistence** across requests
- **Automatic session extraction** from cookies

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Spring Boot backend running on `http://localhost:8080`

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd blog-fe
```

2. # **Install dependencies**
   A modern, responsive React-based blog application with secure cookie-based session authentication. Users can create, read, update, and delete blogs, with user-specific blog management and protected routes.

---

## 🔐 Authentication Overview

The app uses **Cookie-based Session Authentication** with a Spring Boot backend.

**How it Works:**

1. **Login**

   - User submits credentials via login form.
   - Backend validates credentials and creates a session.
   - JSESSIONID cookie is sent to the browser.

2. **Protected Routes**

   - Frontend `ProtectedRoute` component checks authentication via `/api/auth/check`.
   - Redirects unauthenticated users to the login page.

3. **API Requests**

   - All protected API requests include session cookies using `withCredentials: true`.

---

## 🏗️ Project Structure

```
src/
├── components/
│      ├── Login.jsx
│      ├── SignUp.jsx
│      |── ProtectedRoute.jsx
│      ├── CreateBlog.jsx
│      ├── GetAllBlogs.jsx
│      ├── GetBlogById.jsx
│      ├── UpdateBlog.jsx
│      ├── DeleteBlog.jsx
│      |── MyBlogs.jsx
│      └── Navbar.jsx
├── styles/                     # CSS files for components
├── App.js
└── index.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn
- Spring Boot backend running on `http://localhost:8080`

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd blog-fe
```

2. Install dependencies:

> > > > > > > 47e84002767c603c0d1d8001ce9fe738b1b7f6ef

```bash
npm install
```

<<<<<<< HEAD 3. **Start the development server**

```bash
npm start
```

4. **Access the application**

```
http://localhost:3000
```

## 📋 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App

## 🔧 Configuration

### Backend API Configuration

The application expects the backend to be running on `http://localhost:8080` with the following endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `GET /api/auth/check` - Authentication status check
- `POST /api/auth/logout` - User logout
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs/create` - Create new blog
- `GET /api/blogs/:id` - Get blog by ID
- `PUT /api/blogs/:id` - Update blog
- `DELETE /api/blogs/:id` - Delete blog

### CORS Configuration

Ensure your Spring Boot backend is configured to accept credentials:

```java
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
```

## 🎯 Key Features

### User Authentication

- Secure login/logout functionality
- Session-based authentication
- Protected route access
- Automatic session validation

### Blog Management

- Create, read, update, delete blog posts
- User-specific blog management
- Real-time authentication checks
- Responsive design

### Security

- Cookie-based session management
- CSRF protection through session cookies
- Secure credential handling
- Route-level protection

## 🔍 Understanding the Code

### Authentication Components

#### ProtectedRoute.jsx

````javascript
// Wraps components that require authentication
const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get("http://localhost:8080/api/auth/check", {
          withCredentials: true,
        });
        setIsAuth(true);
      } catch (err) {
=======
3. Start the development server:

```bash
npm start
````

4. Access the app at:

```
http://localhost:3000
```

---

## 🔧 Backend API Endpoints

| Endpoint                 | Method | Description                 |
| ------------------------ | ------ | --------------------------- |
| `/api/auth/login`        | POST   | User login                  |
| `/api/auth/signup`       | POST   | User registration           |
| `/api/auth/check`        | GET    | Authentication status check |
| `/api/auth/logout`       | POST   | Logout user                 |
| `/api/blogs`             | GET    | Get all blogs               |
| `/api/blogs/create`      | POST   | Create a new blog           |
| `/api/blogs/:id`         | GET    | Get blog by ID              |
| `/api/blogs/update/:id`  | PUT    | Update blog                 |
| `/api/blogs//delete/:id` | DELETE | Delete blog                 |

> Ensure backend is configured to allow credentials (`allowCredentials=true`) for CORS.

---

## 🎯 Key Features

- **User Authentication**

  - Session-based login/logout
  - Protected routes
  - Automatic session validation

- **Blog Management**

  - Create, read, update, delete blogs
  - User-specific blogs
  - Image support
  - Timestamp formatting (DD-MM-YYYY HH:mm)

- **Responsive Design**

  - Full-width navbar
  - Body content occupies 80% width with 10% margins
  - Mobile-friendly and modern UI

- **Security**

  - Cookie-based session authentication
  - HttpOnly and secure cookies
  - Route-level protection

---

## 💡 Recommended Frontend Practices

- Wrap protected pages with `ProtectedRoute` to enforce authentication.
- Include `withCredentials: true` in all Axios requests to protected APIs.
- Display timestamps in a user-friendly format using `toLocaleString`.
- Use a consistent color palette and CSS variables for global styling.

---

## 🔍 Component Overview

### `ProtectedRoute.jsx`

```javascript
const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get("http://localhost:8080/api/auth/check", { withCredentials: true });
        setIsAuth(true);
      } catch {
>>>>>>> 47e84002767c603c0d1d8001ce9fe738b1b7f6ef
        setIsAuth(false);
      }
    };
    checkAuth();
  }, []);
<<<<<<< HEAD

=======

>>>>>>> 47e84002767c603c0d1d8001ce9fe738b1b7f6ef
  return isAuth ? children : <Navigate to="/login" />;
};
```

<<<<<<< HEAD

#### Login.jsx

````javascript
// Handles user login with session creation
=======
### `Login.jsx` (Example)

```javascript
>>>>>>> 47e84002767c603c0d1d8001ce9fe738b1b7f6ef
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(
      "http://localhost:8080/api/auth/login",
      { username, password },
      { withCredentials: true }
    );
<<<<<<< HEAD
    if (response.status === 200) {
      navigate("/blogs");
    }
  } catch (error) {
=======
    if (response.status === 200) navigate("/blogs");
  } catch {
>>>>>>> 47e84002767c603c0d1d8001ce9fe738b1b7f6ef
    alert("Login failed");
  }
};
````

<<<<<<< HEAD

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**

   - Ensure backend allows credentials: `allowCredentials = "true"`
   - Check that frontend and backend are on different ports

2. **Session Not Persisting**

   - Verify `withCredentials: true` is set on all API calls
   - Check that backend is properly setting session cookies

3. **Authentication Check Failing**
   - Ensure backend `/api/auth/check` endpoint is working
   - Verify session is being stored correctly in backend

## 📚 Learning Resources

This application demonstrates:

- React functional components with hooks
- Axios HTTP client configuration
- Cookie-based authentication
- Route protection patterns
- Session management
- Error handling in React applications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

# This project is licensed under the MIT License.

---

## 🐛 Troubleshooting

- **CORS Errors:** Ensure backend allows credentials and correct origin.
- **Session Issues:** Verify `withCredentials: true` on all API calls and proper backend session handling.
- **Authentication Failures:** Confirm `/api/auth/check` is working and session is valid.

---

## 🔚 Conclusion

This React-based blog frontend demonstrates a modern, secure, and responsive application architecture with session-based authentication. It provides full CRUD functionality for blogs, user-specific access control, and a clean, professional UI.

> > > > > > > 47e84002767c603c0d1d8001ce9fe738b1b7f6ef

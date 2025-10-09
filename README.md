# Blog Frontend Application

A modern, responsive React-based blog application with secure cookie-based session authentication. Users can create, read, update, and delete blogs, with user-specific blog management and protected routes.

---

## 🔐 Authentication Overview

The app uses **Cookie-based Session Authentication** with a Spring Boot backend.

**How it Works:**

1. **Login**

   * User submits credentials via login form.
   * Backend validates credentials and creates a session.
   * JSESSIONID cookie is sent to the browser.

2. **Protected Routes**

   * Frontend `ProtectedRoute` component checks authentication via `/api/auth/check`.
   * Redirects unauthenticated users to the login page.

3. **API Requests**

   * All protected API requests include session cookies using `withCredentials: true`.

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

* Node.js (v14+)
* npm or yarn
* Spring Boot backend running on `http://localhost:8080`

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd blog-fe
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Access the app at:

```
http://localhost:3000
```

---

## 🔧 Backend API Endpoints

| Endpoint            | Method | Description                 |
| ------------------- | ------ | --------------------------- |
| `/api/auth/login`   | POST   | User login                  |
| `/api/auth/signup`  | POST   | User registration           |
| `/api/auth/check`   | GET    | Authentication status check |
| `/api/auth/logout`  | POST   | Logout user                 |
| `/api/blogs`        | GET    | Get all blogs               |
| `/api/blogs/create` | POST   | Create a new blog           |
| `/api/blogs/:id`    | GET    | Get blog by ID              |
| `/api/blogs/update/:id`    | PUT    | Update blog                 |
| `/api/blogs//delete/:id`    | DELETE | Delete blog                 |

> Ensure backend is configured to allow credentials (`allowCredentials=true`) for CORS.

---

## 🎯 Key Features

* **User Authentication**

  * Session-based login/logout
  * Protected routes
  * Automatic session validation

* **Blog Management**

  * Create, read, update, delete blogs
  * User-specific blogs
  * Image support
  * Timestamp formatting (DD-MM-YYYY HH:mm)

* **Responsive Design**

  * Full-width navbar
  * Body content occupies 80% width with 10% margins
  * Mobile-friendly and modern UI

* **Security**

  * Cookie-based session authentication
  * HttpOnly and secure cookies
  * Route-level protection

---

## 💡 Recommended Frontend Practices

* Wrap protected pages with `ProtectedRoute` to enforce authentication.
* Include `withCredentials: true` in all Axios requests to protected APIs.
* Display timestamps in a user-friendly format using `toLocaleString`.
* Use a consistent color palette and CSS variables for global styling.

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
        setIsAuth(false);
      }
    };
    checkAuth();
  }, []);

  return isAuth ? children : <Navigate to="/login" />;
};
```

### `Login.jsx` (Example)

```javascript
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(
      "http://localhost:8080/api/auth/login",
      { username, password },
      { withCredentials: true }
    );
    if (response.status === 200) navigate("/blogs");
  } catch {
    alert("Login failed");
  }
};
```

---

## 🐛 Troubleshooting

* **CORS Errors:** Ensure backend allows credentials and correct origin.
* **Session Issues:** Verify `withCredentials: true` on all API calls and proper backend session handling.
* **Authentication Failures:** Confirm `/api/auth/check` is working and session is valid.

---
## 🔚 Conclusion

This React-based blog frontend demonstrates a modern, secure, and responsive application architecture with session-based authentication. It provides full CRUD functionality for blogs, user-specific access control, and a clean, professional UI.

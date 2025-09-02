# University Management System - Frontend

This is the React.js frontend application for the University Course Management System.

## 🚀 Features

- **Modern React 18**: Built with the latest React features and hooks
- **Responsive Design**: Bootstrap 5 with custom styling for all devices
- **Routing**: React Router v6 for seamless navigation
- **Form Validation**: Client-side validation with error handling
- **API Integration**: Axios for backend communication
- **State Management**: React hooks for local state management

## 🏗️ Architecture

- **Component-Based**: Modular React components for reusability
- **Routing**: Single Page Application with React Router
- **Styling**: Bootstrap 5 + custom CSS for modern UI
- **HTTP Client**: Axios for REST API communication

## 📋 Prerequisites

- Node.js 16+ and npm
- Backend Spring Boot application running on port 8080

## 🔧 Setup Instructions

### 1. Install Dependencies

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### 2. Start Development Server

```bash
# Start the development server
npm start
```

The application will open in your browser at `http://localhost:3000`

### 3. Build for Production

```bash
# Create production build
npm run build
```

## 📁 Project Structure

```
frontend/
├── public/                 # Static files
│   └── index.html         # Main HTML file
├── src/                   # Source code
│   ├── components/        # React components
│   │   ├── courses/       # Course-related components
│   │   ├── students/      # Student-related components
│   │   ├── Navigation.js  # Navigation component
│   │   ├── Home.js        # Home page component
│   │   └── Dashboard.js   # Dashboard component
│   ├── App.js             # Main App component
│   ├── index.js           # Application entry point
│   ├── App.css            # Main application styles
│   └── index.css          # Global styles
└── package.json           # Dependencies and scripts
```

## 🎯 Components Overview

### Core Components
- **Navigation**: Main navigation bar with routing
- **Home**: Welcome page with system overview
- **Dashboard**: Statistics and overview dashboard

### Course Management
- **CourseList**: Display all courses in a table
- **CourseForm**: Add/edit course form with validation

### Student Management
- **StudentList**: Display all students in a table
- **StudentForm**: Add/edit student form with validation

## 🎨 UI Features

### Design System
- **Bootstrap 5**: Modern CSS framework
- **Responsive Grid**: Mobile-first responsive design
- **Custom Styling**: Enhanced visual appeal with custom CSS
- **Icons**: Emoji icons for visual enhancement

### User Experience
- **Loading States**: Spinners and loading indicators
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time validation feedback
- **Responsive Tables**: Mobile-friendly data display

## 🔌 API Integration

### Backend Communication
- **Base URL**: `http://localhost:8080` (configured in package.json proxy)
- **HTTP Client**: Axios for REST API calls
- **Error Handling**: Comprehensive error handling and user feedback

### API Endpoints Used
- `GET /api/courses` - Fetch all courses
- `POST /api/courses` - Create new course
- `PUT /api/courses/{id}` - Update course
- `DELETE /api/courses/{id}` - Delete course
- `GET /api/students` - Fetch all students
- `POST /api/students` - Create new student
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

## 🚀 Development

### Adding New Features
1. Create new component in appropriate directory
2. Add routing in `App.js`
3. Update navigation if needed
4. Add any required API calls

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use meaningful component and variable names
- Implement proper error handling
- Add loading states for async operations

### State Management
- Use `useState` for local component state
- Use `useEffect` for side effects and API calls
- Use `useNavigate` for programmatic navigation
- Use `useParams` for route parameters

## 🧪 Testing

### Available Scripts
```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Build for production
npm run build
```

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure Spring Boot backend is running on port 8080
   - Check proxy configuration in package.json
   - Verify CORS settings in backend

2. **Port Already in Use**
   - Kill process using port 3000
   - Or change port: `PORT=3001 npm start`

3. **Build Errors**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

4. **Dependency Issues**
   - Clear npm cache: `npm cache clean --force`
   - Delete package-lock.json and reinstall

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deployment Options
- **Netlify**: Drag and drop build folder
- **Vercel**: Connect GitHub repository
- **AWS S3**: Upload build folder to S3 bucket
- **Heroku**: Use Heroku CLI deployment

### Environment Variables
Create `.env` file for production:
```
REACT_APP_API_URL=https://your-backend-url.com
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Considerations

- Input validation on client and server
- CORS configuration in backend
- No sensitive data in client-side code
- HTTPS for production deployment

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Bootstrap Documentation](https://getbootstrap.com/)
- [Axios Documentation](https://axios-http.com/)

## 🤝 Contributing

1. Follow the existing code style
2. Add proper error handling
3. Include loading states for async operations
4. Test on multiple devices and browsers
5. Update documentation as needed

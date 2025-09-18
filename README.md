# Nutrient Calculator

A full-stack web application for nutrient tracking, diet planning, and meal analysis.

## Features

- **User Authentication**: Secure login and signup functionality
- **Dashboard**: Personalized overview of nutrition goals and progress
- **Meal Analyzer**: Analyze meals and get nutritional breakdown
- **Diet Plan Generator**: Create customized diet plans based on user preferences
- **Charts & Visualizations**: Interactive charts to track progress

## Tech Stack

### Frontend
- React.js
- CSS Modules
- React Router (if implemented)
- Context API for state management

### Backend
- Flask (Python)
- SQLite database
- RESTful API endpoints

## Project Structure

```
Nutrient-calc/
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment variables (ignored)
│   └── instance/
│       └── users.db           # SQLite database
├── frontend/
│   ├── package.json           # Node.js dependencies
│   ├── public/                # Static assets
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── contexts/          # React Context providers
│   │   └── App.js             # Main App component
│   └── .gitignore
├── README.md
└── .gitignore (if needed at root)
```

## Setup Instructions

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Set up environment variables in `.env` file:
   ```
   SECRET_KEY=your_secret_key_here
   # Add other required environment variables
   ```

4. Initialize the database (if needed):
   ```bash
   # Run any database initialization commands here
   ```

5. Start the Flask development server:
   ```bash
   python app.py
   ```

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will typically run on `http://localhost:3000` and the backend on `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/logout` - User logout

### User Data
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Meals
- `POST /api/meals/analyze` - Analyze meal nutrition
- `GET /api/meals/history` - Get meal history

### Diet Plans
- `POST /api/diet/generate` - Generate diet plan
- `GET /api/diet/current` - Get current diet plan

## Development

### Running Both Servers

To run both frontend and backend simultaneously:

1. Terminal 1 (Backend):
   ```bash
   cd backend
   python app.py
   ```

2. Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm start
   ```

### Environment Variables

Create `.env` files in both directories with the following structure:

**Backend `.env`:**
```
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///instance/users.db
FLASK_ENV=development
```

**Frontend `.env`:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or suggestions, please open an issue on GitHub or contact the development team.

---

**Note:** Make sure to update the API endpoints and setup instructions based on your actual implementation. Also, add any additional features or components as they are developed.

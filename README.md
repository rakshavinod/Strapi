# Strapi + React Full Stack Project

This project consists of a Strapi backend and React frontend application.

## Project Structure

```
├── backend/          # Strapi CMS backend
├── frontend/         # React frontend application
├── .vscode/          # VS Code configuration
└── README.md         # This file
```

## Prerequisites

- Node.js (v20.x or higher)
- npm (v6.x or higher)

## Getting Started

### Option 1: Run both projects simultaneously

1. Open VS Code in the project root directory
2. Use Ctrl+Shift+P and run "Tasks: Run Task"
3. Select "Start Both Projects"

This will start both the Strapi backend and React frontend concurrently.

### Option 2: Run projects individually

#### Backend (Strapi)

```bash
cd backend
npm run develop
```

The Strapi admin panel will be available at: http://localhost:1337/admin

#### Frontend (React)

```bash
cd frontend
npm start
```

The React application will be available at: http://localhost:3000

## Available Scripts

### Backend (Strapi)

- `npm run develop` - Start Strapi in development mode
- `npm run start` - Start Strapi in production mode
- `npm run build` - Build Strapi for production
- `npm run strapi` - Access Strapi CLI commands

### Frontend (React)

- `npm start` - Start development server
- `npm test` - Run test suite
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (irreversible)

## Development

### VS Code Tasks

This project includes VS Code tasks for easy development:

- **Start Strapi Backend**: Runs the backend development server
- **Start React Frontend**: Runs the frontend development server
- **Start Both Projects**: Runs both backend and frontend concurrently

### Debugging

Launch configurations are available in VS Code:

- **Launch Strapi Backend**: Debug the Strapi backend
- **Launch React Frontend**: Debug the React frontend
- **Launch Full Stack**: Debug both applications together

## Project Details

### Backend (Strapi)

- **Framework**: Strapi v5.31.3
- **Database**: SQLite (better-sqlite3)
- **Language**: TypeScript
- **Port**: 1337 (default)

### Frontend (React)

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Create React App
- **Port**: 3000 (default)

## Next Steps

1. Configure your Strapi content types in the admin panel
2. Set up API endpoints in Strapi
3. Connect your React frontend to the Strapi API
4. Build your application features

## Useful Resources

- [Strapi Documentation](https://docs.strapi.io/)
- [React Documentation](https://react.dev/)
- [Create React App Documentation](https://create-react-app.dev/)

# Full Stack Intern Portal

A complete intern dashboard application with React frontend and Node.js backend.

## Screenshots
<img width="1920" height="1080" alt="Screenshot (119)" src="https://github.com/user-attachments/assets/0132fccb-fb0c-42f9-8d04-469050812763" />
<img width="1920" height="1080" alt="Screenshot (118)" src="https://github.com/user-attachments/assets/702f288e-f5e0-408d-8a0b-37afc1063381" />
<img width="1920" height="1080" alt="Screenshot (116)" src="https://github.com/user-attachments/assets/10bc1ac0-9729-4014-b0ca-d10c0077341d" />
<img width="1920" height="1080" alt="Screenshot (117)" src="https://github.com/user-attachments/assets/e7681792-a77d-4c62-929b-1624c3a74793" />

## Features

- Authentication (dummy login/signup)
- Interactive dashboard with donation tracking
- Leaderboard with rankings
- Rewards and achievements system
- Responsive design

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express
- **Icons**: Lucide React

## Local Development

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Setup

1. Clone the repository
   ```bash
   git clone https://github.com/manichandra77/Intern_Portal.git
3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the backend server:
   ```bash
   node server.js
   ```

5. In a new terminal, start the frontend:
   ```bash
   npm run dev
   ```

6. Open http://localhost:5173 in your browser

### Demo Credentials
- Email: alex@example.com
- Password: password


## API Endpoints

- `POST /api/login` - User authentication
- `GET /api/user/:id` - Get user profile
- `GET /api/leaderboard` - Get leaderboard data
- `GET /api/rewards/:userId` - Get user rewards
- `GET /api/stats/:userId` - Get user statistics

## Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── services/       # API service layer
│   ├── types/          # TypeScript type definitions
│   └── ...
├── server.js           # Express backend server
└── ...
```
This starts the React app at http://localhost:5173

Open the app

Navigate to: http://localhost:5173

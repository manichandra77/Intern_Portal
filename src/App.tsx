import React, { useState } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Leaderboard } from './components/Leaderboard';
import { User } from './types';

type Page = 'login' | 'dashboard' | 'leaderboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
  };

  const handleNavigate = (page: 'dashboard' | 'leaderboard') => {
    setCurrentPage(page);
  };

  if (currentPage === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  if (currentPage === 'leaderboard') {
    return (
      <Leaderboard
        currentUser={currentUser}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
      />
    );
  }

  return (
    <Dashboard
      user={currentUser}
      onLogout={handleLogout}
      onNavigate={handleNavigate}
    />
  );
}

export default App;
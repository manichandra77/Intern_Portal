import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award, TrendingUp, LogOut } from 'lucide-react';
import { User } from '../types';
import { api } from '../services/api';

interface LeaderboardProps {
  currentUser: User;
  onLogout: () => void;
  onNavigate: (page: 'dashboard' | 'leaderboard') => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ currentUser, onLogout, onNavigate }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const data = await api.getLeaderboard();
        setUsers(data);
      } catch (error) {
        console.error('Failed to load leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center text-gray-500 font-bold">#{rank}</div>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500';
      case 3:
        return 'bg-gradient-to-r from-amber-400 to-amber-600';
      default:
        return 'bg-gradient-to-r from-blue-400 to-blue-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-900">Intern Portal</h1>
              </div>
              <nav className="ml-10 flex space-x-8">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="text-gray-500 hover:text-gray-900 px-1 pb-4 text-sm font-medium transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => onNavigate('leaderboard')}
                  className="text-blue-600 border-b-2 border-blue-600 px-1 pb-4 text-sm font-medium"
                >
                  Leaderboard
                </button>
              </nav>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center text-gray-500 hover:text-gray-900 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-4">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h2>
          <p className="text-gray-600">See how you stack up against other interns</p>
        </div>

        {/* Top 3 Podium */}
        <div className="mb-12">
          <div className="flex justify-center items-end space-x-4 mb-8">
            {users.slice(0, 3).map((user, index) => {
              const actualRank = index + 1;
              const podiumOrder = [1, 0, 2]; // Second, First, Third
              const displayIndex = podiumOrder.indexOf(index);
              const height = displayIndex === 1 ? 'h-32' : displayIndex === 0 ? 'h-24' : 'h-20';
              
              return (
                <div key={user.id} className={`flex flex-col items-center ${displayIndex === 1 ? 'order-2' : displayIndex === 0 ? 'order-1' : 'order-3'}`}>
                  <div className="relative mb-4">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className={`w-16 h-16 rounded-full border-4 ${
                        actualRank === 1 ? 'border-yellow-400' : 
                        actualRank === 2 ? 'border-gray-400' : 'border-amber-600'
                      }`}
                    />
                    <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${getRankBadgeColor(actualRank)}`}>
                      <span className="text-white text-sm font-bold">{actualRank}</span>
                    </div>
                  </div>
                  <div className={`${height} w-24 ${getRankBadgeColor(actualRank)} rounded-t-lg flex flex-col justify-center items-center text-white`}>
                    <div className="text-lg font-bold">${user.donationsRaised.toLocaleString()}</div>
                    <div className="text-sm opacity-90">{user.name.split(' ')[0]}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Rankings */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Full Rankings
            </h3>
          </div>
          
          <div className="divide-y divide-gray-100">
            {users.map((user, index) => {
              const rank = index + 1;
              const isCurrentUser = user.id === currentUser.id;
              
              return (
                <div
                  key={user.id}
                  className={`px-6 py-4 transition-colors ${
                    isCurrentUser ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 mr-4">
                        {getRankIcon(rank)}
                      </div>
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full mr-4"
                      />
                      <div>
                        <div className={`font-semibold ${isCurrentUser ? 'text-blue-900' : 'text-gray-900'}`}>
                          {user.name} {isCurrentUser && <span className="text-blue-600">(You)</span>}
                        </div>
                        <div className="text-sm text-gray-500">
                          {user.referralCode}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${isCurrentUser ? 'text-blue-900' : 'text-gray-900'}`}>
                        ${user.donationsRaised.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        Total Raised
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Competition Stats</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                ${users.reduce((sum, user) => sum + user.donationsRaised, 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Raised</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {users.length}
              </div>
              <div className="text-sm text-gray-600">Active Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                ${Math.round(users.reduce((sum, user) => sum + user.donationsRaised, 0) / users.length).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Average per Intern</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
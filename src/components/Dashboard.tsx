import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Trophy, 
  Users, 
  Target, 
  Copy, 
  CheckCircle,
  Star,
  Gift,
  LogOut
} from 'lucide-react';
import { User, Reward, Stats } from '../types';
import { api } from '../services/api';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onNavigate: (page: 'dashboard' | 'leaderboard') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onNavigate }) => {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [rewardsData, statsData] = await Promise.all([
          api.getRewards(user.id),
          api.getStats(user.id)
        ]);
        setRewards(rewardsData);
        setStats(statsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user.id]);

  const copyReferralCode = async () => {
    await navigator.clipboard.writeText(user.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const unlockedRewards = rewards.filter(r => r.unlocked);
  const nextReward = rewards.find(r => !r.unlocked);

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
                  className="text-blue-600 border-b-2 border-blue-600 px-1 pb-4 text-sm font-medium"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => onNavigate('leaderboard')}
                  className="text-gray-500 hover:text-gray-900 px-1 pb-4 text-sm font-medium transition-colors"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-full border-4 border-white/20 mr-6"
              />
              <div>
                <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
                <p className="text-blue-100">Ready to make a difference today?</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-100 mb-1">Current Rank</div>
              <div className="text-4xl font-bold">#{user.rank}</div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Donations</p>
                <p className="text-3xl font-bold text-gray-900">${user.donationsRaised.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Current Rank</p>
                <p className="text-3xl font-bold text-gray-900">#{stats?.rank}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Participants</p>
                <p className="text-3xl font-bold text-gray-900">{stats?.totalParticipants}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Rewards Unlocked</p>
                <p className="text-3xl font-bold text-gray-900">{unlockedRewards.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Referral Code */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Your Referral Code
              </h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-mono font-bold text-gray-900">
                    {user.referralCode}
                  </span>
                  <button
                    onClick={copyReferralCode}
                    className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    {copied ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Share this code with friends to earn bonus points when they make donations!
              </p>
            </div>

            {/* Progress to Next Milestone */}
            {stats?.nextMilestone && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Milestone</h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>${user.donationsRaised}</span>
                    <span>${stats.nextMilestone}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${Math.min((user.donationsRaised / stats.nextMilestone) * 100, 100)}%`
                      }}
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  ${(stats.nextMilestone - user.donationsRaised).toLocaleString()} to go!
                </p>
              </div>
            )}
          </div>

          {/* Rewards Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <Gift className="w-5 h-5 mr-2 text-purple-600" />
                Rewards & Achievements
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rewards.map((reward) => (
                  <div
                    key={reward.id}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      reward.unlocked
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center mb-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg mr-3 ${
                          reward.unlocked
                            ? 'bg-green-100'
                            : 'bg-gray-200'
                        }`}
                      >
                        {reward.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${
                          reward.unlocked ? 'text-green-900' : 'text-gray-700'
                        }`}>
                          {reward.title}
                        </h4>
                        {reward.unlocked && (
                          <span className="inline-flex items-center text-xs text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Unlocked
                          </span>
                        )}
                      </div>
                    </div>
                    <p className={`text-sm ${
                      reward.unlocked ? 'text-green-700' : 'text-gray-600'
                    }`}>
                      {reward.description}
                    </p>
                    {!reward.unlocked && (
                      <p className="text-xs text-gray-500 mt-2">
                        Unlock at ${reward.threshold.toLocaleString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
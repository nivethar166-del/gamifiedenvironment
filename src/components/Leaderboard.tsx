import React, { useState, useEffect } from 'react';
import { Trophy, Medal, TrendingUp, Users, Crown } from 'lucide-react';
import { motion } from 'motion/react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface LeaderboardProps {
  currentUserPoints: number;
  userName: string;
  userAvatar: string;
}

interface LeaderboardUser {
  name: string;
  email: string;
  avatar: string;
  points: number;
  level: number;
  streak: number;
  badges: number;
  completedChallenges: number;
  isCurrentUser?: boolean;
}

export function Leaderboard({ currentUserPoints, userName, userAvatar }: LeaderboardProps) {
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'alltime'>('week');
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, [userName]);

  const fetchLeaderboard = async () => {
    setIsLoading(true);
    try {
      const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-addb5ee8`;
      
      const response = await fetch(`${serverUrl}/leaderboard`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      if (response.ok) {
        const result = await response.json();
        const leaderboardData = result.data.map((user: any) => ({
          ...user,
          isCurrentUser: user.name === userName,
        }));
        setUsers(leaderboardData);
        console.log('Leaderboard fetched from server:', leaderboardData.length, 'users');
      } else {
        console.error('Failed to fetch leaderboard:', await response.text());
        // Fallback to localStorage if server fails
        loadFromLocalStorage();
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      // Fallback to localStorage if server fails
      loadFromLocalStorage();
    } finally {
      setIsLoading(false);
    }
  };

  const loadFromLocalStorage = () => {
    // Fallback: Get all registered users from localStorage
    const allUsers: LeaderboardUser[] = [];
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('ecoquest_user_')) {
        try {
          const userData = localStorage.getItem(key);
          if (userData) {
            const parsed = JSON.parse(userData);
            
            // Skip staff users
            if (parsed.user?.role === "staff") {
              continue;
            }
            
            const earnedBadgesCount = parsed.badges?.filter((b: any) => b.earned).length || 0;
            
            allUsers.push({
              name: parsed.user?.name || 'Anonymous',
              email: parsed.user?.email || '',
              avatar: parsed.user?.avatar || '🎯',
              points: parsed.userPoints || 0,
              level: parsed.userLevel || 1,
              streak: parsed.streak || 0,
              badges: earnedBadgesCount,
              completedChallenges: parsed.completedChallenges || 0,
              isCurrentUser: parsed.user?.name === userName,
            });
          }
        } catch (error) {
          console.error('Error parsing user data:', error);
        }
      }
    }
    
    setUsers(allUsers);
  };

  const sortedUsers = [...users].sort((a, b) => b.points - a.points);
  const currentUserRank = sortedUsers.findIndex(u => u.isCurrentUser) + 1;
  
  // Calculate stats from real users
  const totalUsers = users.length;
  const totalChallengesCompleted = users.reduce((sum, u) => sum + u.completedChallenges, 0);
  const totalPoints = users.reduce((sum, u) => sum + u.points, 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-lime-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lime-300">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 text-8xl opacity-20">🏆</div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white">Leaderboard</h2>
              <p className="text-white/90">Compete with eco warriors worldwide</p>
            </div>
          </div>
        </div>
      </div>

      {/* Your Rank Card */}
      {currentUserRank > 0 && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl">
                {userAvatar}
              </div>
              <div>
                <div className="text-white/80 text-sm mb-1">Your Rank</div>
                <div className="text-3xl mb-1">#{currentUserRank}</div>
                <div className="text-white/90 text-sm">{currentUserPoints} points</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/80 text-sm mb-1">To Next Rank</div>
              <div className="text-2xl">
                {sortedUsers[currentUserRank - 2] 
                  ? `${sortedUsers[currentUserRank - 2].points - currentUserPoints} pts`
                  : '🏆'
                }
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Timeframe Selector */}
      <div className="flex gap-2 bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
        <button
          onClick={() => setTimeframe('week')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            timeframe === 'week'
              ? 'bg-gradient-to-r from-green-400 to-teal-500 text-white'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          This Week
        </button>
        <button
          onClick={() => setTimeframe('month')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            timeframe === 'month'
              ? 'bg-gradient-to-r from-green-400 to-teal-500 text-white'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          This Month
        </button>
        <button
          onClick={() => setTimeframe('alltime')}
          className={`flex-1 py-2 rounded-xl transition-all ${
            timeframe === 'alltime'
              ? 'bg-gradient-to-r from-green-400 to-teal-500 text-white'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          All Time
        </button>
      </div>

      {/* Top 3 Podium */}
      {sortedUsers.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 items-end">
          {/* 2nd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl p-4 mb-3">
              <div className="text-4xl mb-2">{sortedUsers[1].avatar}</div>
              <div className="text-2xl mb-1">2</div>
              <div className="text-white text-sm">{sortedUsers[1].name}</div>
              <div className="text-white/90 text-sm mt-1">{sortedUsers[1].points} pts</div>
            </div>
            <div className="h-20 bg-gradient-to-b from-gray-300 to-gray-400 rounded-t-xl flex items-center justify-center">
              <Medal className="w-8 h-8 text-white" />
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-4 mb-3 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Crown className="w-8 h-8 text-yellow-400 drop-shadow-lg" />
              </div>
              <div className="text-5xl mb-2 mt-2">{sortedUsers[0].avatar}</div>
              <div className="text-3xl mb-1">1</div>
              <div className="text-white">{sortedUsers[0].name}</div>
              <div className="text-white/90 text-sm mt-1">{sortedUsers[0].points} pts</div>
            </div>
            <div className="h-32 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-t-xl flex items-center justify-center">
              <Trophy className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-orange-400 to-amber-600 rounded-2xl p-4 mb-3">
              <div className="text-4xl mb-2">{sortedUsers[2].avatar}</div>
              <div className="text-2xl mb-1">3</div>
              <div className="text-white text-sm">{sortedUsers[2].name}</div>
              <div className="text-white/90 text-sm mt-1">{sortedUsers[2].points} pts</div>
            </div>
            <div className="h-16 bg-gradient-to-b from-orange-400 to-amber-600 rounded-t-xl flex items-center justify-center">
              <Medal className="w-7 h-7 text-white" />
            </div>
          </motion.div>
        </div>
      )}

      {/* Show message if less than 3 users */}
      {sortedUsers.length < 3 && sortedUsers.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 text-center border-2 border-blue-200">
          <div className="text-5xl mb-3">🌟</div>
          <h3 className="text-gray-800 mb-2">Growing Community!</h3>
          <p className="text-gray-600">More eco warriors are joining. Keep up the great work!</p>
        </div>
      )}

      {/* Full Rankings */}
      {sortedUsers.length > 0 ? (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-4">Full Rankings</h3>
          <div className="space-y-2">
            {sortedUsers.map((user, index) => (
              <motion.div
                key={`${user.email}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                  user.isCurrentUser
                    ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className={`text-xl w-8 text-center ${
                  index < 3 ? 'font-bold' : ''
                }`}>
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-xl flex items-center justify-center text-2xl">
                  {user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="text-gray-800">{user.name}</div>
                    {user.isCurrentUser && (
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">You</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                    <span>Lvl {user.level}</span>
                    <span>•</span>
                    <span>🔥 {user.streak} days</span>
                    <span>•</span>
                    <span>🏆 {user.badges} badges</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl text-gray-800 mb-1">{user.points}</div>
                  <div className="text-sm text-gray-500">pts</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-gray-800 mb-2">Be the First!</h3>
          <p className="text-gray-600">Start your eco journey and be the first on the leaderboard!</p>
        </div>
      )}

      {/* Community Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-100">
          <Users className="w-8 h-8 text-blue-600 mb-3" />
          <div className="text-2xl text-gray-800 mb-1">{totalUsers}</div>
          <div className="text-gray-600">Active Players</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100">
          <Trophy className="w-8 h-8 text-green-600 mb-3" />
          <div className="text-2xl text-gray-800 mb-1">{totalChallengesCompleted}</div>
          <div className="text-gray-600">Challenges Completed</div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
          <TrendingUp className="w-8 h-8 text-purple-600 mb-3" />
          <div className="text-2xl text-gray-800 mb-1">{totalPoints.toLocaleString()}</div>
          <div className="text-gray-600">Total Impact Points</div>
        </div>
      </div>
    </div>
  );
}
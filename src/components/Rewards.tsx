import React from 'react';
import { Award, Trophy, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface RewardsProps {
  badges: Array<{ id: number; name: string; icon: string; earned: boolean }>;
  userPoints: number;
  userLevel: number;
}

export function Rewards({ badges, userPoints, userLevel }: RewardsProps) {
  const earnedBadges = badges.filter(b => b.earned);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-3xl p-8 text-white relative overflow-hidden border-4 border-yellow-300 shadow-2xl shadow-yellow-500/30">
        <div className="absolute top-0 right-0 text-9xl opacity-20">🏆</div>
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-xl">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-white drop-shadow-lg">Rewards & Achievements</h2>
              <p className="text-white/90 drop-shadow-md">Celebrate your sustainability journey</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-lime-500 text-center">
          <div className="text-4xl mb-2">🏅</div>
          <div className="text-3xl text-lime-300 mb-1">{earnedBadges.length}</div>
          <div className="text-sm text-gray-400">Badges Earned</div>
        </div>
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-lime-500 text-center">
          <div className="text-4xl mb-2">⚡</div>
          <div className="text-3xl text-lime-300 mb-1">{userLevel}</div>
          <div className="text-sm text-gray-400">Current Level</div>
        </div>
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-lime-500 text-center">
          <div className="text-4xl mb-2">💎</div>
          <div className="text-3xl text-lime-300 mb-1">{userPoints}</div>
          <div className="text-sm text-gray-400">Total Points</div>
        </div>
      </div>

      {/* All Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-lime-500"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
            <Trophy className="w-6 h-6 text-gray-900" />
          </div>
          <div>
            <h3 className="text-lime-300">Achievement Badges</h3>
            <p className="text-sm text-gray-400">Complete challenges to unlock badges</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              className={`rounded-2xl p-4 text-center relative overflow-hidden shadow-lg ${
                badge.earned
                  ? 'bg-gradient-to-br from-lime-400 to-green-500 shadow-lime-500/50 border-4 border-lime-300'
                  : 'bg-gray-900/50 border-4 border-gray-700 opacity-60'
              }`}
            >
              <div className="relative z-10">
                <div className={`text-5xl mb-2 ${!badge.earned && 'grayscale'}`}>{badge.icon}</div>
                <p className={`text-sm ${badge.earned ? 'text-gray-900' : 'text-gray-400'}`}>{badge.name}</p>
              </div>
              {badge.earned && (
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Rewards Info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-purple-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-purple-300">How to Earn Badges</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Complete learning modules to unlock module badges</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Finish eco challenges to earn achievement badges</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Win mini games to unlock gaming badges</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Reach higher levels for special milestone badges</span>
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-blue-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-blue-300">Point System</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Earn 50 points for each completed module</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Get 30 points for finishing challenges</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Win 20 points for each game victory</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lime-400">•</span>
              <span>Level up every 200 points earned</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Edit2, LogOut, Trophy, Target, Zap, Award } from 'lucide-react';
import { XPHistory } from './XPHistory';

interface ProfilePageProps {
  user: { name: string; avatar: string; grade: string; email?: string; role?: string };
  setUser: (user: any) => void;
  userPoints: number;
  userLevel: number;
  badges: Array<{ id: number; name: string; icon: string; earned: boolean }>;
  onLogout: () => void;
  xpHistory: any[];
}

export function ProfilePage({ user, setUser, userPoints, userLevel, badges, onLogout, xpHistory }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);

  const avatars = ['🎯', '🌟', '🚀', '🦸', '🧙', '🦊', '🐼', '🦋', '🌺', '🌈', '⚡', '💎'];

  const handleSave = () => {
    setUser({ ...user, name, avatar: selectedAvatar });
    setIsEditing(false);
  };

  const earnedBadges = badges.filter(b => b.earned);
  
  // Check if user is staff
  const isStaff = user.role === 'staff';

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl p-8 text-white relative overflow-hidden shadow-xl border-4 ${
          isStaff 
            ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 border-indigo-400 shadow-indigo-500/30'
            : 'bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 border-lime-400 shadow-lime-500/30'
        }`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" />
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center text-6xl border-4 border-white/30 shadow-lg">
              {user.avatar}
            </div>
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-white mb-1">{user.name}</h2>
              <p className={`mb-2 ${isStaff ? 'text-indigo-100' : 'text-lime-100'}`}>
                {isStaff ? 'Teacher/Staff' : user.grade}
              </p>
              {user.email && (
                <p className="text-white/70 text-sm mb-2">{user.email}</p>
              )}
              {/* Only show stats for students */}
              {!isStaff && (
                <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-white/30">
                    Level {userLevel}
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-white/30">
                    {userPoints} Points
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-white/30">
                    {earnedBadges.length} Badges
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-xl transition-all flex items-center gap-2 border-2 border-white/30"
            >
              <Edit2 className="w-5 h-5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Edit Profile Section */}
      {isEditing && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-4 border-lime-300"
        >
          <h3 className="text-gray-800 mb-4">Edit Your Profile</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border-2 border-lime-200 rounded-xl focus:border-lime-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Choose Avatar</label>
              <div className="grid grid-cols-6 gap-2">
                {avatars.map((avatar) => (
                  <button
                    key={avatar}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`w-14 h-14 rounded-xl text-3xl flex items-center justify-center transition-all ${
                      selectedAvatar === avatar
                        ? 'bg-gradient-to-br from-lime-400 to-green-500 shadow-lg scale-110 border-2 border-lime-600'
                        : 'bg-gray-100 hover:bg-lime-50 border-2 border-gray-200'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="bg-gradient-to-r from-lime-500 to-green-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all border-2 border-lime-600"
              >
                Save Changes
              </button>
              <button
                onClick={() => { setIsEditing(false); setName(user.name); setSelectedAvatar(user.avatar); }}
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition-all border-2 border-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Only show gamification elements for students */}
      {!isStaff && (
        <>
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-4">
            <StatCard icon={<Trophy className="w-6 h-6" />} label="Total Points" value={userPoints} color="from-yellow-400 to-orange-500" />
            <StatCard icon={<Zap className="w-6 h-6" />} label="Current Level" value={userLevel} color="from-purple-400 to-pink-500" />
            <StatCard icon={<Award className="w-6 h-6" />} label="Badges Earned" value={earnedBadges.length} color="from-green-400 to-teal-500" />
            <StatCard icon={<Target className="w-6 h-6" />} label="Activities" value={xpHistory.length} color="from-blue-400 to-cyan-500" />
          </div>

          {/* XP History & Achievement Timeline */}
          <XPHistory events={xpHistory} />

          {/* My Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-lg border-4 border-lime-200"
          >
            <h3 className="text-gray-800 mb-4">🏅 My Badges ({earnedBadges.length}/{badges.length})</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-2xl text-center transition-all ${
                    badge.earned
                      ? 'bg-gradient-to-br from-lime-50 to-green-50 border-4 border-lime-400'
                      : 'bg-gray-50 border-4 border-gray-200 opacity-50'
                  }`}
                >
                  <div className={`text-5xl mb-2 ${!badge.earned && 'grayscale'}`}>{badge.icon}</div>
                  <p className="text-sm text-gray-700">{badge.name}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}

      {/* Staff-specific profile info */}
      {isStaff && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-8 shadow-lg border-4 border-indigo-200"
        >
          <h3 className="text-gray-800 mb-6 flex items-center gap-2">
            <User className="w-6 h-6 text-indigo-600" />
            Staff Information
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b-2 border-gray-100">
              <span className="text-gray-600">Role</span>
              <span className="text-gray-900">Teacher/Staff</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b-2 border-gray-100">
              <span className="text-gray-600">Name</span>
              <span className="text-gray-900">{user.name}</span>
            </div>
            {user.email && (
              <div className="flex items-center justify-between py-3 border-b-2 border-gray-100">
                <span className="text-gray-600">Email</span>
                <span className="text-gray-900">{user.email}</span>
              </div>
            )}
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600">Account Type</span>
              <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm border-2 border-indigo-300">
                Educator Access
              </span>
            </div>
          </div>
          <div className="mt-6 p-4 bg-indigo-50 rounded-xl border-2 border-indigo-200">
            <p className="text-indigo-900 text-sm">
              <strong>Note:</strong> As a staff member, you have access to the Student Monitor dashboard to track and view all student progress and activities.
            </p>
          </div>
        </motion.div>
      )}

      {/* Logout Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center"
      >
        <button
          onClick={onLogout}
          className="bg-red-100 hover:bg-red-200 text-red-600 px-8 py-4 rounded-2xl transition-all flex items-center gap-2 mx-auto border-4 border-red-300 hover:shadow-lg"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </motion.div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: any) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg border-4 border-lime-200">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg`}>
        <div className="text-white">{icon}</div>
      </div>
      <div className="text-2xl text-gray-800 mb-1">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
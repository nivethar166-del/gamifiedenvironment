import React from 'react';
import { Trophy, Flame, Star, TrendingUp, Target, Zap, Leaf } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  userPoints: number;
  userLevel: number;
  badges: Array<{ id: number; name: string; icon: string; earned: boolean }>;
  userName: string;
  streak?: number;
}

// Environmental quotes that change daily
const environmentalQuotes = [
  { text: "The Earth does not belong to us. We belong to the Earth.", author: "Chief Seattle" },
  { text: "We won't have a society if we destroy the environment.", author: "Margaret Mead" },
  { text: "The greatest threat to our planet is the belief that someone else will save it.", author: "Robert Swan" },
  { text: "There is no such thing as 'away'. When we throw anything away, it must go somewhere.", author: "Annie Leonard" },
  { text: "The climate crisis has already been solved. We already have all the facts and solutions.", author: "Greta Thunberg" },
  { text: "What we are doing to the forests of the world is but a mirror reflection of what we are doing to ourselves.", author: "Mahatma Gandhi" },
  { text: "Only when the last tree has died and the last river been poisoned will we realize we cannot eat money.", author: "Cree Proverb" },
  { text: "The environment is where we all meet; where we all have a mutual interest.", author: "Lady Bird Johnson" },
  { text: "Never doubt that a small group of thoughtful, committed citizens can change the world.", author: "Margaret Mead" },
  { text: "We do not inherit the Earth from our ancestors; we borrow it from our children.", author: "Native American Proverb" },
  { text: "In every walk with nature, one receives far more than he seeks.", author: "John Muir" },
  { text: "The Earth is what we all have in common.", author: "Wendell Berry" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Small acts, when multiplied by millions of people, can transform the world.", author: "Howard Zinn" },
  { text: "Look deep into nature, and then you will understand everything better.", author: "Albert Einstein" },
];

export function Dashboard({ userPoints, userLevel, badges, userName, streak = 0 }: DashboardProps) {
  const nextLevelPoints = (userLevel + 1) * 200;
  const progressToNextLevel = (userPoints % 200) / 200 * 100;
  const earnedBadges = badges.filter(b => b.earned);

  // Get daily quote based on day of year
  const getDailyQuote = () => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return environmentalQuotes[dayOfYear % environmentalQuotes.length];
  };

  const dailyQuote = getDailyQuote();

  const stats = [
    { label: 'Total Points', value: userPoints, icon: Trophy, color: 'from-yellow-400 to-orange-500' },
    { label: 'Current Level', value: userLevel, icon: Star, color: 'from-purple-400 to-pink-500' },
    { label: 'Day Streak', value: streak, icon: Flame, color: 'from-red-400 to-orange-500' },
    { label: 'Badges Earned', value: earnedBadges.length, icon: Target, color: 'from-green-400 to-teal-500' },
  ];

  const allTasks = [
    { id: 1, title: 'Complete Water Conservation Quiz', points: 50, progress: 60 },
    { id: 2, title: 'Plant a Tree Challenge', points: 100, progress: 0 },
    { id: 3, title: 'Reduce Plastic Use for 3 Days', points: 75, progress: 33 },
  ];

  // Filter to show only tasks that are not 100% complete
  const upcomingTasks = allTasks.filter(task => task.progress < 100);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-lime-500/30 border-4 border-lime-400"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24" />
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-white mb-2">Welcome back, {userName || 'Eco Warrior'}! 🌍</h2>
              <p className="text-white/90 mb-4">You're making amazing progress on your sustainability journey!</p>
            </div>
            <div className="hidden sm:block text-6xl animate-bounce">🌱</div>
          </div>
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/90 text-sm">Level {userLevel} Progress</span>
              <span className="text-white/90 text-sm">{userPoints % 200}/{nextLevelPoints - (userLevel * 200)} XP</span>
            </div>
            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressToNextLevel}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full shadow-lg"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-4 shadow-lg border-4 border-lime-200 hover:border-lime-400 transition-all"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-lg`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl text-gray-800 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Featured Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-3xl overflow-hidden shadow-xl border-4 border-lime-400"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1663312790104-c16cd011b761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmVlcyUyMG5hdHVyZXxlbnwxfHx8fDE3NjU0NDY1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Forest Nature"
          className="w-full h-48 object-cover"
        />
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Tasks */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-4 border-lime-200"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-orange-500" />
            <h3 className="text-gray-800">Upcoming Tasks</h3>
          </div>
          <div className="space-y-4">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-gray-700 flex-1">{task.title}</p>
                  <span className="text-green-600 text-sm whitespace-nowrap">+{task.points} pts</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-lime-400 to-green-500 rounded-full transition-all shadow-sm"
                    style={{ width: `${task.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-lg border-4 border-purple-200"
        >
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-purple-500" />
            <h3 className="text-gray-800">Recent Achievements</h3>
          </div>
          <div className="space-y-3">
            {earnedBadges.slice(-3).reverse().map((badge) => (
              <div key={badge.id} className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200">
                <div className="text-3xl">{badge.icon}</div>
                <div className="flex-1">
                  <p className="text-gray-800">{badge.name}</p>
                  <p className="text-xs text-gray-600">Badge Unlocked!</p>
                </div>
              </div>
            ))}
            {earnedBadges.length === 0 && (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">🏆</div>
                <p className="text-gray-500 text-sm">Complete activities to earn your first achievement!</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Daily Environmental Quote */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-emerald-50 via-green-50 to-lime-50 rounded-2xl p-8 border-4 border-green-300 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 text-8xl opacity-10">🌍</div>
        <div className="absolute bottom-0 left-0 text-6xl opacity-10">🌱</div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="w-6 h-6 text-green-600" />
            <h3 className="text-gray-800">🌿 Today's Eco-Wisdom</h3>
          </div>
          <blockquote className="text-xl text-gray-700 italic mb-3 leading-relaxed">
            "{dailyQuote.text}"
          </blockquote>
          <p className="text-gray-600 text-right">— {dailyQuote.author}</p>
        </div>
      </motion.div>
    </div>
  );
}
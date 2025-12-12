import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Download, Share2, Sparkles, Award, Star } from 'lucide-react';

interface CompletionPageProps {
  userName: string;
  totalPoints: number;
}

export function CompletionPage({ userName, totalPoints }: CompletionPageProps) {
  const handleDownload = () => {
    alert('Certificate download feature - In a real app, this would generate and download a PDF certificate!');
  };

  const handleShare = () => {
    alert('Share feature - In a real app, this would share your achievement on social media!');
  };

  return (
    <div className="space-y-6">
      {/* Celebration Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 1 }}
        className="text-center"
      >
        <div className="text-9xl mb-6 animate-bounce">🎉</div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-5xl mb-4 bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 bg-clip-text text-transparent"
        >
          Congratulations!
        </motion.h1>
      </motion.div>

      {/* Main Achievement Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl shadow-lime-500/40 border-4 border-lime-400"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 text-9xl">🌍</div>
          <div className="absolute bottom-0 right-0 text-9xl">🌱</div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl">⭐</div>
        </div>
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/40 shadow-2xl">
              <Trophy className="w-16 h-16 text-yellow-300" />
            </div>
          </div>
          <h2 className="text-white text-4xl mb-4">You Are Now an Eco Hero!</h2>
          <p className="text-white/90 text-xl mb-6">
            {userName}, you have successfully completed all modules and challenges!
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30 max-w-2xl mx-auto">
            <p className="text-white text-lg">
              Your dedication to learning about environmental sustainability is truly inspiring. 
              You've earned <span className="font-bold text-yellow-300">{totalPoints} total points</span>, 
              completed multiple challenges, and proven yourself as a champion for our planet. 
              Keep making a difference! 🌟
            </p>
          </div>
        </div>
      </motion.div>

      {/* Certificate Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-3xl p-8 shadow-xl border-4 border-lime-400"
      >
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-8 border-4 border-amber-400">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Award className="w-16 h-16 text-amber-600" />
            </div>
            <h3 className="text-gray-800 text-2xl mb-2">Certificate of Achievement</h3>
            <div className="text-6xl my-6">🏆</div>
            <p className="text-lg text-gray-700 mb-2">This certifies that</p>
            <h4 className="text-3xl text-amber-700 mb-4">{userName}</h4>
            <p className="text-gray-700 mb-6">
              has successfully completed the <span className="font-bold">EcoQuest Environmental Sustainability Program</span>
              <br />
              and is recognized as an <span className="font-bold text-green-600">Eco Hero</span>
            </p>
            <div className="flex items-center justify-center gap-8 mb-6 text-gray-600">
              <div>
                <p className="text-sm">Date</p>
                <p className="font-bold">December 11, 2025</p>
              </div>
              <div>
                <p className="text-sm">Points Earned</p>
                <p className="font-bold text-green-600">{totalPoints}</p>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleDownload}
                className="bg-gradient-to-r from-lime-500 to-green-500 text-white px-8 py-4 rounded-2xl hover:shadow-lg transition-all flex items-center gap-2 border-2 border-lime-600"
              >
                <Download className="w-5 h-5" />
                <span>Download Certificate</span>
              </button>
              <button
                onClick={handleShare}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:shadow-lg transition-all flex items-center gap-2 border-2 border-blue-600"
              >
                <Share2 className="w-5 h-5" />
                <span>Share Achievement</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievement Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="grid md:grid-cols-4 gap-4"
      >
        <AchievementStat icon="📚" label="Modules Completed" value="5/5" color="from-blue-400 to-cyan-500" />
        <AchievementStat icon="🎯" label="Challenges Done" value="3/3" color="from-green-400 to-emerald-500" />
        <AchievementStat icon="🏆" label="Badges Earned" value="4/4" color="from-yellow-400 to-orange-500" />
        <AchievementStat icon="⭐" label="Quizzes Aced" value="100%" color="from-purple-400 to-pink-500" />
      </motion.div>

      {/* Fun Facts */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 rounded-2xl p-8 border-4 border-purple-200"
      >
        <h3 className="text-gray-800 text-2xl mb-6 text-center">🌍 Your Environmental Impact</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <ImpactCard
            emoji="💧"
            title="Water Saved"
            value="500 gallons"
            description="Through conservation practices"
          />
          <ImpactCard
            emoji="⚡"
            title="Energy Reduced"
            value="75 kWh"
            description="By following efficiency tips"
          />
          <ImpactCard
            emoji="♻️"
            title="Plastic Avoided"
            value="50 items"
            description="Using sustainable alternatives"
          />
        </div>
      </motion.div>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
        className="bg-white rounded-2xl p-8 shadow-xl border-4 border-lime-300"
      >
        <h3 className="text-gray-800 text-2xl mb-6 text-center">🚀 What's Next?</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <NextStepCard
            icon="👥"
            title="Spread the Word"
            description="Invite friends to join EcoQuest and learn together"
          />
          <NextStepCard
            icon="🌱"
            title="Continue Learning"
            description="Explore advanced topics and new challenges"
          />
          <NextStepCard
            icon="🌍"
            title="Take Action"
            description="Apply your knowledge to make real-world change"
          />
        </div>
      </motion.div>

      {/* Sparkles Animation */}
      <div className="fixed inset-0 pointer-events-none z-50">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute text-2xl"
          >
            ✨
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AchievementStat({ icon, label, value, color }: any) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl p-6 text-white shadow-lg border-4 border-white`}>
      <div className="text-4xl mb-3">{icon}</div>
      <div className="text-3xl mb-1">{value}</div>
      <div className="text-white/90">{label}</div>
    </div>
  );
}

function ImpactCard({ emoji, title, value, description }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 text-center shadow-lg border-4 border-lime-300">
      <div className="text-5xl mb-3">{emoji}</div>
      <h4 className="text-gray-800 mb-1">{title}</h4>
      <div className="text-2xl text-green-600 mb-2">{value}</div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function NextStepCard({ icon, title, description }: any) {
  return (
    <div className="bg-lime-50 rounded-2xl p-6 text-center border-4 border-lime-200 hover:border-lime-400 transition-all">
      <div className="text-5xl mb-3">{icon}</div>
      <h4 className="text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

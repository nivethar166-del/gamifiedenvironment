import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Gamepad2, Target, ArrowRight, Star, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export function HomePage({ onGetStarted, onLogin }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-950 to-emerald-950">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 shadow-lg shadow-green-900/50 border-b-4 border-lime-500">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-lime-400 to-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-lime-500/50 border-2 border-lime-300 animate-pulse">
                <Sparkles className="w-6 h-6 text-gray-900" />
              </div>
              <h1 className="text-lime-300 drop-shadow-md">EcoQuest</h1>
            </div>
            <button
              onClick={onLogin}
              className="bg-lime-500 hover:bg-lime-400 text-gray-900 px-6 py-2 rounded-full transition-all shadow-lg hover:shadow-xl border-2 border-lime-300"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-lime-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-gradient-to-r from-lime-400 to-green-500 text-gray-900 px-4 py-2 rounded-full mb-6 shadow-lg shadow-lime-500/50 border-2 border-lime-300 animate-bounce">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Fun Learning Platform</span>
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-lime-300 via-green-300 to-emerald-300 bg-clip-text text-transparent drop-shadow-lg">
                EcoQuest – Learn. Play. Save the Planet.
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                A fun gamified platform that turns environmental learning into exciting missions. 
                Earn points, unlock badges, and become an Eco Hero! 🌍
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onLogin}
                  className="bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 hover:from-lime-600 hover:via-green-600 hover:to-emerald-700 text-gray-900 px-8 py-4 rounded-2xl text-lg transition-all flex items-center gap-2 shadow-xl shadow-lime-500/50 border-2 border-lime-400 hover:scale-105"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-lime-500/50 border-4 border-lime-400 animate-float">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1617488983195-93997cb57cdd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGVudmlyb25tZW50JTIwbmF0dXJlfGVufDF8fHx8MTc2NTQ0Njg5MHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Earth Environment"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent"></div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-5xl shadow-xl shadow-yellow-500/50 border-4 border-lime-300 animate-bounce">
                🌍
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why EcoQuest Section */}
      <section className="py-20 px-4 bg-green-950/50 backdrop-blur-sm border-y-4 border-lime-500">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl mb-4 bg-gradient-to-r from-lime-300 to-green-300 bg-clip-text text-transparent">
              Why EcoQuest?
            </h2>
            <p className="text-xl text-gray-400">Learning about the environment has never been this fun!</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🎮"
              title="Gamified Learning"
              description="Turn boring lessons into exciting games and challenges"
              color="from-lime-400 to-green-500"
              delay={0.1}
            />
            <FeatureCard
              icon="🏆"
              title="Earn Rewards"
              description="Collect badges, points, and certificates as you progress"
              color="from-yellow-400 to-orange-500"
              delay={0.2}
            />
            <FeatureCard
              icon="🌟"
              title="Real Impact"
              description="Apply what you learn with real-world eco challenges"
              color="from-purple-400 to-pink-500"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl mb-4 bg-gradient-to-r from-lime-300 to-green-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-400">Three simple steps to become an Eco Hero</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="1"
              title="Learn"
              description="Explore interactive modules with stories, videos, and quizzes"
              icon={<Sparkles className="w-12 h-12" />}
              delay={0.1}
            />
            <StepCard
              number="2"
              title="Play"
              description="Complete fun games and story missions to test your knowledge"
              icon={<Gamepad2 className="w-12 h-12" />}
              delay={0.2}
            />
            <StepCard
              number="3"
              title="Apply"
              description="Take on real-world eco challenges and make a difference"
              icon={<Target className="w-12 h-12" />}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-950 via-emerald-950 to-teal-950 text-white py-12 px-4 border-t-4 border-lime-500">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-gray-900" />
              </div>
              <h3 className="text-lime-300">EcoQuest</h3>
            </div>
            <p className="text-gray-400">Making sustainability fun for everyone.</p>
          </div>
          <div>
            <h4 className="text-lime-300 mb-4">Features</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Learning Modules</li>
              <li>Mini Games</li>
              <li>Eco Challenges</li>
              <li>Rewards System</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lime-300 mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Help Center</li>
              <li>About Us</li>
              <li>Contact</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lime-300 mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Twitter</li>
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Discord</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-green-800 text-center text-gray-400">
          <p>© 2025 EcoQuest. All rights reserved. 🌍 Save the Planet!</p>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

function FeatureCard({ icon, title, description, color, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all border-4 border-lime-500 hover:scale-105"
    >
      <div className={`w-20 h-20 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-lg border-2 border-white`}>
        {icon}
      </div>
      <h3 className="text-lime-300 mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}

function StepCard({ number, title, description, icon, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="relative bg-green-900/30 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-4 border-lime-500"
    >
      <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-lime-400 to-green-500 rounded-2xl flex items-center justify-center shadow-xl border-4 border-gray-900">
        <span className="text-2xl text-gray-900">{number}</span>
      </div>
      <div className="text-lime-400 mb-4 mt-4">{icon}</div>
      <h3 className="text-lime-300 mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}
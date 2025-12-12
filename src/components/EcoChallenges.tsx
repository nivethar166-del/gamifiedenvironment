import React, { useState } from 'react';
import { Target, Check, Clock, Droplet, Leaf, Zap, Recycle, TreePine } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EcoChallengesProps {
  addPoints: (points: number) => void;
  earnBadge: (badgeId: number) => void;
  completeChallenge: () => void;
}

export function EcoChallenges({ addPoints, earnBadge, completeChallenge }: EcoChallengesProps) {
  const [selectedChallenge, setSelectedChallenge] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<{ [key: number]: number[] }>({});

  const challenges = [
    {
      id: 1,
      title: '7-Day Water Saving Challenge',
      description: 'Reduce your water usage by 20% in one week',
      icon: Droplet,
      color: 'from-blue-400 to-cyan-500',
      points: 150,
      difficulty: 'Easy',
      duration: '7 days',
      participants: 234,
      progress: 28,
      status: 'active',
      steps: [
        'Turn off tap while brushing teeth',
        'Take 5-minute showers',
        'Fix any leaky faucets',
        'Use a bucket to collect shower warmup water',
        'Water plants with saved water',
        'Track your water usage daily',
        'Share your progress',
      ],
    },
    {
      id: 2,
      title: 'Plastic-Free Week',
      description: 'Avoid single-use plastics for 7 days straight',
      icon: Recycle,
      color: 'from-green-400 to-emerald-500',
      points: 200,
      difficulty: 'Medium',
      duration: '7 days',
      participants: 189,
      progress: 14,
      status: 'active',
      steps: [
        'Use reusable shopping bags',
        'Carry a refillable water bottle',
        'Say no to plastic straws',
        'Buy products with minimal packaging',
        'Use cloth bags for produce',
        'Avoid takeout containers',
        'Document your plastic-free journey',
      ],
    },
    {
      id: 3,
      title: 'Plant a Tree',
      description: 'Plant and nurture a tree or plant',
      icon: TreePine,
      color: 'from-green-500 to-teal-600',
      points: 300,
      difficulty: 'Medium',
      duration: '30 days',
      participants: 456,
      progress: 0,
      status: 'available',
      steps: [
        'Research local tree species',
        'Get necessary supplies',
        'Choose the right location',
        'Plant your tree properly',
        'Water it regularly',
        'Monitor growth for 30 days',
        'Share photos of your tree',
      ],
    },
    {
      id: 4,
      title: 'Energy Saver Mission',
      description: 'Reduce electricity usage by 30%',
      icon: Zap,
      color: 'from-yellow-400 to-orange-500',
      points: 175,
      difficulty: 'Easy',
      duration: '14 days',
      participants: 312,
      progress: 0,
      status: 'available',
      steps: [
        'Switch to LED bulbs',
        'Unplug devices when not in use',
        'Use natural light during the day',
        'Set AC/heater to optimal temperature',
        'Air dry clothes instead of using dryer',
        'Track your energy consumption',
        'Share energy-saving tips',
      ],
    },
    {
      id: 5,
      title: 'Zero Waste Day',
      description: 'Generate zero waste for 24 hours',
      icon: Leaf,
      color: 'from-emerald-400 to-green-600',
      points: 250,
      difficulty: 'Hard',
      duration: '1 day',
      participants: 98,
      progress: 0,
      status: 'available',
      steps: [
        'Plan meals to avoid food waste',
        'Bring your own containers',
        'Compost organic waste',
        'Refuse disposable items',
        'Document everything you avoid wasting',
      ],
    },
  ];

  const handleCompleteStep = (challengeId: number, stepIndex: number) => {
    const newCompleted = { ...completedSteps };
    if (!newCompleted[challengeId]) {
      newCompleted[challengeId] = [];
    }
    if (!newCompleted[challengeId].includes(stepIndex)) {
      newCompleted[challengeId] = [...newCompleted[challengeId], stepIndex];
      setCompletedSteps(newCompleted);
      addPoints(20);
    }
  };

  if (selectedChallenge) {
    const challenge = challenges.find(c => c.id === selectedChallenge)!;
    const completed = completedSteps[selectedChallenge] || [];
    const progress = (completed.length / challenge.steps.length) * 100;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        {/* Challenge Header */}
        <div className={`bg-gradient-to-br ${challenge.color} rounded-3xl p-6 text-white relative overflow-hidden`}>
          <div className="absolute top-0 right-0 opacity-10">
            <challenge.icon className="w-48 h-48" />
          </div>
          <button
            onClick={() => setSelectedChallenge(null)}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
          >
            ✕
          </button>
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
              <challenge.icon className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-white mb-2">{challenge.title}</h2>
            <p className="text-white/90 mb-4">{challenge.description}</p>
            <div className="flex flex-wrap gap-3 text-sm">
              <div className="bg-white/20 px-3 py-1 rounded-full">⭐ {challenge.difficulty}</div>
              <div className="bg-white/20 px-3 py-1 rounded-full">⏱️ {challenge.duration}</div>
              <div className="bg-white/20 px-3 py-1 rounded-full">🎯 +{challenge.points} pts</div>
              <div className="bg-white/20 px-3 py-1 rounded-full">👥 {challenge.participants} joined</div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="text-white/90">Progress</span>
                <span className="text-white/90">{completed.length}/{challenge.steps.length} steps</span>
              </div>
              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-white rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Challenge Steps */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-4">Challenge Steps</h3>
          <div className="space-y-3">
            {challenge.steps.map((step, index) => {
              const isCompleted = completed.includes(index);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                    isCompleted ? 'bg-green-50 border-2 border-green-200' : 'bg-gray-50 border-2 border-gray-200'
                  }`}
                >
                  <button
                    onClick={() => handleCompleteStep(challenge.id, index)}
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-white border-2 border-gray-300 hover:border-green-400'
                    }`}
                  >
                    {isCompleted && <Check className="w-5 h-5" />}
                  </button>
                  <div className="flex-1">
                    <p className={`${isCompleted ? 'text-green-700 line-through' : 'text-gray-700'}`}>
                      {step}
                    </p>
                    {isCompleted && (
                      <p className="text-sm text-green-600 mt-1">✓ Completed! +20 pts</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Complete Challenge Button */}
        {progress === 100 && (
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={() => {
              addPoints(challenge.points);
              alert(`🎉 Challenge Complete! You earned ${challenge.points} points!`);
              setSelectedChallenge(null);
              completeChallenge();
            }}
            className={`w-full bg-gradient-to-r ${challenge.color} text-white py-4 rounded-2xl hover:shadow-lg transition-all`}
          >
            🏆 Complete Challenge & Earn {challenge.points} Points!
          </motion.button>
        )}
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-gray-800">Eco Challenges</h2>
            <p className="text-gray-600">Real-world tasks to make a difference</p>
          </div>
        </div>
      </div>

      {/* Active Challenges */}
      <div>
        <h3 className="text-gray-800 mb-4">🔥 Active Challenges</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {challenges.filter(c => c.status === 'active').map((challenge, index) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              index={index}
              onClick={() => setSelectedChallenge(challenge.id)}
              completed={completedSteps[challenge.id]?.length || 0}
              total={challenge.steps.length}
            />
          ))}
        </div>
      </div>

      {/* Available Challenges */}
      <div>
        <h3 className="text-gray-800 mb-4">✨ Available Challenges</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {challenges.filter(c => c.status === 'available').map((challenge, index) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              index={index}
              onClick={() => setSelectedChallenge(challenge.id)}
              completed={0}
              total={challenge.steps.length}
            />
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h3 className="text-gray-800 mb-3">💡 Pro Tips</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• Complete daily steps to build your streak and earn bonus points</li>
          <li>• Share your progress on the leaderboard to inspire others</li>
          <li>• Harder challenges give more points and exclusive badges</li>
          <li>• Take photos to document your eco-actions!</li>
        </ul>
      </div>
    </div>
  );
}

function ChallengeCard({ challenge, index, onClick, completed, total }: any) {
  const progress = (completed / total) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer hover:shadow-lg transition-all"
    >
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${challenge.color} flex items-center justify-center mb-4`}>
        <challenge.icon className="w-7 h-7 text-white" />
      </div>
      <h4 className="text-gray-800 mb-2">{challenge.title}</h4>
      <p className="text-gray-600 text-sm mb-4">{challenge.description}</p>
      <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
        <Clock className="w-4 h-4" />
        <span>{challenge.duration}</span>
        <span>•</span>
        <span className="text-green-600">+{challenge.points} pts</span>
      </div>
      {challenge.status === 'active' && (
        <div>
          <div className="flex items-center justify-between mb-1 text-sm">
            <span className="text-gray-500">Progress</span>
            <span className="text-gray-700">{completed}/{total}</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${challenge.color} rounded-full transition-all`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
      <div className="mt-3 flex items-center gap-2">
        <div className={`px-2 py-1 rounded-full text-xs ${
          challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
          challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {challenge.difficulty}
        </div>
        <div className="text-xs text-gray-500">👥 {challenge.participants}</div>
      </div>
    </motion.div>
  );
}
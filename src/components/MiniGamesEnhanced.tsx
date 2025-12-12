import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Trophy, X, RotateCcw, Zap, Heart, Flame, Star } from 'lucide-react';

interface MiniGamesProps {
  addPoints: (points: number) => void;
}

export function MiniGames({ addPoints }: MiniGamesProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const games = [
    {
      id: 'trash-sort',
      title: 'Trash Sorting Frenzy',
      description: 'Sort waste into correct bins! Build combos for massive points!',
      icon: '♻️',
      color: 'from-green-400 to-emerald-500',
      points: 100,
    },
    {
      id: 'water-saver',
      title: 'Water Drop Rescue',
      description: 'Catch falling water drops! Unlock power-ups and combos!',
      icon: '💧',
      color: 'from-blue-400 to-cyan-500',
      points: 80,
    },
    {
      id: 'pollution-fighter',
      title: 'Pollution Destroyer',
      description: 'Destroy pollution clouds! Chain reactions earn bonus points!',
      icon: '💨',
      color: 'from-purple-400 to-indigo-500',
      points: 120,
    },
    {
      id: 'tree-planter',
      title: 'Speed Tree Planter',
      description: 'Plant trees rapidly! Fill the meter to unlock tree bomb!',
      icon: '🌳',
      color: 'from-green-500 to-lime-400',
      points: 90,
    },
    {
      id: 'plastic-destroyer',
      title: 'Ocean Plastic Hunter',
      description: 'Hunt ocean plastic! Build streak multiplier up to 5x!',
      icon: '🌊',
      color: 'from-cyan-400 to-blue-600',
      points: 110,
    },
    {
      id: 'solar-power',
      title: 'Solar Energy Rush',
      description: 'Connect solar panels! Create massive energy networks!',
      icon: '☀️',
      color: 'from-yellow-400 to-orange-500',
      points: 100,
    },
    {
      id: 'animal-rescue',
      title: 'Wildlife Speed Rescue',
      description: 'Save animals fast! Perfect timing gives double points!',
      icon: '🦁',
      color: 'from-orange-400 to-red-500',
      points: 130,
    },
    {
      id: 'carbon-capture',
      title: 'Carbon Capture Blitz',
      description: 'Capture CO2 emissions! Freeze time with special powerups!',
      icon: '🌡️',
      color: 'from-red-400 to-pink-500',
      points: 140,
    },
  ];

  if (selectedGame === 'trash-sort') {
    return <TrashSortGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'water-saver') {
    return <WaterSaverGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'pollution-fighter') {
    return <PollutionFighterGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'tree-planter') {
    return <TreePlanterGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'plastic-destroyer') {
    return <PlasticDestroyerGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'solar-power') {
    return <SolarPowerGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'animal-rescue') {
    return <AnimalRescueGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  if (selectedGame === 'carbon-capture') {
    return <CarbonCaptureGame onClose={() => setSelectedGame(null)} addPoints={addPoints} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-purple-500/30 border-4 border-purple-300">
        <div className="absolute top-0 right-0 text-8xl opacity-20">🎮</div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center border-2 border-white/30">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white">Eco Warrior Games</h2>
              <p className="text-white/90">Addictive games with combos, power-ups, and massive rewards!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border-4 border-lime-300 hover:border-lime-500 transition-all cursor-pointer hover:scale-105"
            onClick={() => setSelectedGame(game.id)}
          >
            <div className={`w-20 h-20 bg-gradient-to-br ${game.color} rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-lg border-2 border-white animate-pulse`}>
              {game.icon}
            </div>
            <h3 className="text-gray-800 mb-2">{game.title}</h3>
            <p className="text-gray-600 mb-4 text-sm">{game.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-green-600 flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                +{game.points} pts
              </span>
              <button className="bg-gradient-to-r from-lime-400 to-green-500 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all border-2 border-lime-600">
                Play Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-4 border-blue-200">
        <h3 className="text-gray-800 mb-3">🎯 Pro Gamer Tips</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• Build combos to multiply your score massively!</li>
          <li>• Unlock power-ups by maintaining high streaks</li>
          <li>• Each game has hidden bonus mechanics to discover</li>
          <li>• Perfect plays give 2x points - master the timing!</li>
          <li>• Compete with friends and climb the leaderboard!</li>
        </ul>
      </div>
    </div>
  );
}

// Enhanced Trash Sort Game with Combo System
function TrashSortGame({ onClose, addPoints }: any) {
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [currentItem, setCurrentItem] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [showCombo, setShowCombo] = useState(false);
  const [perfectStreak, setPerfectStreak] = useState(0);

  const items = [
    { name: 'Plastic Bottle', type: 'recycle', emoji: '🍾' },
    { name: 'Banana Peel', type: 'compost', emoji: '🍌' },
    { name: 'Paper', type: 'recycle', emoji: '📄' },
    { name: 'Battery', type: 'hazard', emoji: '🔋' },
    { name: 'Apple Core', type: 'compost', emoji: '🍎' },
    { name: 'Glass Jar', type: 'recycle', emoji: '🫙' },
    { name: 'Food Wrapper', type: 'trash', emoji: '🧻' },
    { name: 'Cardboard', type: 'recycle', emoji: '📦' },
    { name: 'Coffee Grounds', type: 'compost', emoji: '☕' },
    { name: 'Aluminum Can', type: 'recycle', emoji: '🥫' },
    { name: 'Paint Can', type: 'hazard', emoji: '🎨' },
    { name: 'Newspaper', type: 'recycle', emoji: '📰' },
    { name: 'Eggshells', type: 'compost', emoji: '🥚' },
    { name: 'Styrofoam', type: 'trash', emoji: '📦' },
    { name: 'Phone Battery', type: 'hazard', emoji: '📱' },
  ];

  const bins = [
    { type: 'recycle', label: 'Recycle', color: 'from-green-400 to-emerald-500', emoji: '♻️' },
    { type: 'compost', label: 'Compost', color: 'from-amber-600 to-orange-700', emoji: '🌱' },
    { type: 'trash', label: 'Trash', color: 'from-gray-400 to-gray-600', emoji: '🗑️' },
    { type: 'hazard', label: 'Hazardous', color: 'from-red-400 to-red-600', emoji: '⚠️' },
  ];

  const handleSort = (binType: string) => {
    if (items[currentItem].type === binType) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      setPerfectStreak(perfectStreak + 1);
      
      const comboBonus = Math.floor(newCombo / 3) * 5;
      const basePoints = 10 + comboBonus;
      setScore(score + basePoints);
      
      if (newCombo % 3 === 0) {
        setShowCombo(true);
        setTimeout(() => setShowCombo(false), 1000);
      }

      if (currentItem === items.length - 1) {
        setGameOver(true);
        const finalPoints = score + basePoints + (lives * 30) + (perfectStreak * 5);
        addPoints(finalPoints);
      } else {
        setCurrentItem(currentItem + 1);
      }
    } else {
      setLives(lives - 1);
      setCombo(0);
      if (lives - 1 === 0) {
        setGameOver(true);
        addPoints(score);
      } else {
        setCurrentItem(currentItem + 1);
      }
    }
  };

  if (gameOver) {
    const finalPoints = score + (lives * 30) + (perfectStreak * 5);
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white text-center shadow-xl border-4 border-green-300">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-6xl mb-4"
          >
            {lives > 0 ? '🏆' : '🎯'}
          </motion.div>
          <h2 className="text-white mb-2">{lives > 0 ? 'FLAWLESS VICTORY!' : 'Mission Complete!'}</h2>
          <p className="text-white/90 mb-4">Sorted {currentItem + 1} items | Max Combo: {combo}x</p>
          
          <div className="bg-white/20 rounded-2xl p-4 mb-4">
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div>
                <div className="text-2xl mb-1">{score}</div>
                <div className="text-white/80">Base Score</div>
              </div>
              <div>
                <div className="text-2xl mb-1 text-yellow-300">+{lives * 30}</div>
                <div className="text-white/80">Lives Bonus</div>
              </div>
              <div>
                <div className="text-2xl mb-1 text-pink-300">+{perfectStreak * 5}</div>
                <div className="text-white/80">Perfect Streak</div>
              </div>
            </div>
          </div>

          <div className="text-5xl mb-6 text-yellow-300">Total: {finalPoints} pts</div>
          
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => { setScore(0); setCurrentItem(0); setGameOver(false); setLives(3); setCombo(0); setPerfectStreak(0); }}
              className="bg-white text-green-600 px-6 py-3 rounded-xl hover:shadow-lg transition-all border-2 border-green-300 flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </button>
            <button
              onClick={onClose}
              className="bg-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/30 transition-all border-2 border-white/30"
            >
              Exit
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 shadow-lg border-4 border-lime-300 flex items-center justify-between">
        <div>
          <h3 className="text-gray-800">Trash Sorting Frenzy</h3>
          <p className="text-gray-600">Score: {score} | Item {currentItem + 1}/{items.length}</p>
        </div>
        <div className="flex items-center gap-4">
          {combo >= 3 && (
            <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full animate-pulse">
              <Flame className="w-4 h-4" />
              <span>{combo}x COMBO!</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-red-500">
            {Array.from({ length: lives }).map((_, i) => (
              <Heart key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <button onClick={onClose} className="w-10 h-10 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showCombo && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white px-12 py-8 rounded-3xl shadow-2xl border-4 border-white text-center"
          >
            <div className="text-6xl mb-2">🔥</div>
            <div className="text-3xl">COMBO x{combo}!</div>
            <div className="text-xl">+{Math.floor(combo / 3) * 5} Bonus Points!</div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={currentItem}
        initial={{ scale: 0.5, opacity: 0, rotateY: 180 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="bg-gradient-to-r from-lime-400 to-green-500 rounded-3xl p-12 text-center shadow-xl border-4 border-lime-600"
      >
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-8xl mb-4"
        >
          {items[currentItem].emoji}
        </motion.div>
        <h3 className="text-white text-2xl mb-2">{items[currentItem].name}</h3>
        <p className="text-white/90">Which bin does this belong in?</p>
        {combo > 0 && (
          <div className="mt-4 text-yellow-300 text-xl">
            Combo: {combo}x
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {bins.map((bin) => (
          <motion.button
            key={bin.type}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSort(bin.type)}
            className={`bg-gradient-to-br ${bin.color} text-white p-6 rounded-2xl hover:shadow-2xl transition-all border-4 border-white/30`}
          >
            <div className="text-4xl mb-2">{bin.emoji}</div>
            <div>{bin.label}</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Enhanced Water Saver Game with Power-ups
function WaterSaverGame({ onClose, addPoints }: any) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [drops, setDrops] = useState<Array<{ id: number; x: number; y: number; type: string; points: number }>>([]);
  const [gameOver, setGameOver] = useState(false);
  const [multiplier, setMultiplier] = useState(1);
  const [streak, setStreak] = useState(0);
  const [showPowerUp, setShowPowerUp] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
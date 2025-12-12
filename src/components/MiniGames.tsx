import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Clock, Star, Award, Zap, Check, AlertCircle, ChevronRight, Flame, Droplets, Wind, Sun, TreePine, Recycle, Trash2, Leaf, Factory, Building2, Waves, Shield, Target, Brain, Rocket, Heart } from 'lucide-react';

interface MiniGamesProps {
  addPoints: (points: number, reason?: string, type?: string, icon?: string) => void;
  completeGame: () => void;
  userGrade?: string;
}

export function MiniGames({ addPoints, completeGame, userGrade }: MiniGamesProps) {
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  // Auto-determine user's grade category based on their signup grade
  const getUserGradeCategory = () => {
    if (!userGrade) return null;
    
    const gradeNum = parseInt(userGrade.replace(/\D/g, '')) || 0;
    
    if (gradeNum >= 1 && gradeNum <= 6) return 'elementary';
    if (gradeNum >= 7 && gradeNum <= 9) return 'middle';
    if (gradeNum > 9) return 'high';
    
    return null;
  };

  const userGradeCategory = getUserGradeCategory();

  const gradeLevels = [
    {
      id: 'elementary',
      title: 'Grades 1-6',
      subtitle: 'Elementary',
      description: 'Simple and fun games with colorful interactions!',
      color: 'from-pink-400 via-rose-400 to-red-400',
      icon: '🎈',
    },
    {
      id: 'middle',
      title: 'Grades 7-9',
      subtitle: 'Middle School',
      description: 'Logic-based challenges with strategy!',
      color: 'from-blue-400 via-indigo-400 to-purple-400',
      icon: '🧩',
    },
    {
      id: 'high',
      title: 'Above 9',
      subtitle: 'High School',
      description: 'Complex real-world scenarios and management!',
      color: 'from-orange-400 via-amber-400 to-yellow-400',
      icon: '🎓',
    },
  ];

  // Filter grade levels to show only user's category
  const filteredGradeLevels = userGradeCategory 
    ? gradeLevels.filter(level => level.id === userGradeCategory)
    : gradeLevels;

  const games = {
    elementary: [
      {
        id: 'trash-sort',
        title: 'Trash Sort Game',
        description: 'Drag trash items into correct bins!',
        icon: '♻️',
        color: 'from-lime-400 to-green-500',
        points: 150,
      },
      {
        id: 'water-plants',
        title: 'Water the Plants',
        description: 'Tap plants to water and watch them grow!',
        icon: '🌱',
        color: 'from-teal-400 to-cyan-500',
        points: 140,
      },
      {
        id: 'animal-rescue',
        title: 'Animal Rescue',
        description: 'Click to save animals from pollution!',
        icon: '🦋',
        color: 'from-purple-400 to-pink-500',
        points: 130,
      },
      {
        id: 'clean-river',
        title: 'Clean the River',
        description: 'Tap trash to clean the river!',
        icon: '🏞️',
        color: 'from-blue-400 to-indigo-500',
        points: 145,
      },
      {
        id: 'plant-grow',
        title: 'Plant & Grow Challenge',
        description: 'Plant seeds and grow trees fast!',
        icon: '🌳',
        color: 'from-green-400 to-emerald-500',
        points: 135,
      },
    ],
    middle: [
      {
        id: 'disaster-quiz',
        title: 'Disaster Safety Quiz',
        description: 'Answer questions on floods, fires, earthquakes!',
        icon: '🚨',
        color: 'from-red-400 to-orange-500',
        points: 160,
      },
      {
        id: 'eco-puzzle',
        title: 'Eco Puzzle Builder',
        description: 'Match elements to repair ecosystems!',
        icon: '🧩',
        color: 'from-emerald-400 to-teal-500',
        points: 170,
      },
      {
        id: 'drone-simulator',
        title: 'Eco-Rescue Drone',
        description: 'Control drone to clean and rescue!',
        icon: '🚁',
        color: 'from-sky-400 to-blue-500',
        points: 180,
      },
      {
        id: 'smart-garden',
        title: 'Smart Garden Management',
        description: 'Allocate water and sunlight efficiently!',
        icon: '🌻',
        color: 'from-yellow-400 to-amber-500',
        points: 165,
      },
      {
        id: 'eco-match',
        title: 'Eco Quiz Matching',
        description: 'Match sustainability icons with actions!',
        icon: '🎯',
        color: 'from-violet-400 to-purple-500',
        points: 155,
      },
    ],
    high: [
      {
        id: 'eco-survival',
        title: 'Eco-Survival Adventure',
        description: 'Manage virtual environment and resources!',
        icon: '🌍',
        color: 'from-green-400 to-lime-500',
        points: 200,
      },
      {
        id: 'city-defender',
        title: 'City Defender - Tower Defense',
        description: 'Place eco-towers to stop pollution!',
        icon: '🏰',
        color: 'from-cyan-400 to-blue-500',
        points: 220,
      },
      {
        id: 'time-machine',
        title: 'Climate Time Machine',
        description: 'Adjust sliders to see Earth\'s future!',
        icon: '⏰',
        color: 'from-indigo-400 to-purple-500',
        points: 190,
      },
      {
        id: 'wildlife-tycoon',
        title: 'Wildlife Tycoon',
        description: 'Build and manage an eco-park!',
        icon: '🦁',
        color: 'from-orange-400 to-red-500',
        points: 210,
      },
      {
        id: 'green-city',
        title: 'Smart Green City Builder',
        description: 'Build a sustainable futuristic city!',
        icon: '🏙️',
        color: 'from-teal-400 to-emerald-500',
        points: 230,
      },
    ],
  };

  if (selectedGame && selectedGrade) {
    const gradeGames = games[selectedGrade as keyof typeof games];
    const game = gradeGames.find(g => g.id === selectedGame);
    if (game) {
      return (
        <GameRouter
          game={game}
          onClose={() => setSelectedGame(null)}
          addPoints={addPoints}
          completeGame={completeGame}
        />
      );
    }
  }

  if (selectedGrade) {
    const gradeLevel = gradeLevels.find(g => g.id === selectedGrade);
    const gradeGames = games[selectedGrade as keyof typeof games];

    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedGrade(null)}
          className="flex items-center gap-2 text-lime-300 hover:text-lime-200 transition-colors"
        >
          ← Back to Grade Levels
        </button>

        <div className={`bg-gradient-to-r ${gradeLevel?.color} rounded-3xl p-6 text-white border-4 border-white/30 shadow-xl`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-5xl">{gradeLevel?.icon}</span>
            <div>
              <h2 className="text-white">{gradeLevel?.title}</h2>
              <p className="text-white/90">{gradeLevel?.description}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gradeGames.map((game, index) => (
            <motion.button
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedGame(game.id)}
              className={`bg-gradient-to-br ${game.color} p-6 rounded-2xl text-left hover:scale-105 transition-all border-4 border-white/30 shadow-xl`}
            >
              <div className="text-5xl mb-3">{game.icon}</div>
              <h3 className="text-white mb-2">{game.title}</h3>
              <p className="text-white/90 text-sm mb-4">{game.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <Trophy className="w-5 h-5" />
                  <span>{game.points} pts</span>
                </div>
                <ChevronRight className="w-6 h-6 text-white" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-6 text-white border-4 border-purple-400 shadow-xl">
        <h2 className="text-white mb-2 flex items-center gap-2">
          <Zap className="w-8 h-8" /> 15 Interactive Mini Games
        </h2>
        <p className="text-white/90">{userGradeCategory ? 'Play fun educational games for your grade level!' : 'Choose your grade level and play fun educational games!'}</p>
      </div>

      <div className={`grid grid-cols-1 ${filteredGradeLevels.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-3'} gap-6`}>
        {filteredGradeLevels.map((level, index) => (
          <motion.button
            key={level.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedGrade(level.id)}
            className={`bg-gradient-to-br ${level.color} p-8 rounded-3xl text-left hover:scale-105 transition-all border-4 border-white/30 shadow-xl`}
          >
            <div className="text-6xl mb-4">{level.icon}</div>
            <h3 className="text-white mb-1">{level.title}</h3>
            <p className="text-white/80 text-sm mb-3">{level.subtitle}</p>
            <p className="text-white/90 mb-4">{level.description}</p>
            <div className="flex items-center gap-2 text-white">
              <span>5 Games</span>
              <ChevronRight className="w-5 h-5" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Game Router Component
function GameRouter({ game, onClose, addPoints, completeGame }: any) {
  const gameComponents: { [key: string]: React.ComponentType<any> } = {
    'trash-sort': TrashSortGame,
    'water-plants': WaterPlantsGame,
    'animal-rescue': AnimalRescueGame,
    'clean-river': CleanRiverGame,
    'plant-grow': PlantGrowGame,
    'disaster-quiz': DisasterQuizGame,
    'eco-puzzle': EcoPuzzleGame,
    'drone-simulator': DroneSimulatorGame,
    'smart-garden': SmartGardenGame,
    'eco-match': EcoMatchGame,
    'eco-survival': EcoSurvivalGame,
    'city-defender': CityDefenderGame,
    'time-machine': TimeMachineGame,
    'wildlife-tycoon': WildlifeTycoonGame,
    'green-city': GreenCityGame,
  };

  const GameComponent = gameComponents[game.id];

  return (
    <div className="min-h-[600px]">
      <GameComponent
        game={game}
        onClose={onClose}
        addPoints={addPoints}
        completeGame={completeGame}
      />
    </div>
  );
}

// ELEMENTARY GAMES (Grades 1-6)

// 1. Trash Sort Game
function TrashSortGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [currentTrash, setCurrentTrash] = useState<any>(null);
  const [sortedCount, setSortedCount] = useState(0);

  const trashItems = [
    { id: 1, name: 'Plastic Bottle', type: 'plastic', icon: '🍾', color: 'bg-blue-400' },
    { id: 2, name: 'Banana Peel', type: 'organic', icon: '🍌', color: 'bg-green-400' },
    { id: 3, name: 'Soda Can', type: 'metal', icon: '🥫', color: 'bg-gray-400' },
    { id: 4, name: 'Apple Core', type: 'organic', icon: '🍎', color: 'bg-green-400' },
    { id: 5, name: 'Aluminum Foil', type: 'metal', icon: '📄', color: 'bg-gray-400' },
    { id: 6, name: 'Plastic Bag', type: 'plastic', icon: '🛍️', color: 'bg-blue-400' },
    { id: 7, name: 'Orange Peel', type: 'organic', icon: '🍊', color: 'bg-green-400' },
    { id: 8, name: 'Metal Can', type: 'metal', icon: '🥤', color: 'bg-gray-400' },
  ];

  const bins = [
    { type: 'plastic', name: 'Plastic', icon: '♻️', color: 'bg-blue-500' },
    { type: 'metal', name: 'Metal', icon: '🔩', color: 'bg-gray-500' },
    { type: 'organic', name: 'Organic', icon: '🌿', color: 'bg-green-500' },
  ];

  useEffect(() => {
    setCurrentTrash(trashItems[Math.floor(Math.random() * trashItems.length)]);
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameOver]);

  const handleBinClick = (binType: string) => {
    if (!currentTrash || gameOver) return;

    if (binType === currentTrash.type) {
      const points = 20;
      setScore(score + points);
      setSortedCount(sortedCount + 1);
      setFeedback({ message: `+${points} pts! Correct! ✓`, type: 'success' });
      
      // Get new trash
      setTimeout(() => {
        setCurrentTrash(trashItems[Math.floor(Math.random() * trashItems.length)]);
        setFeedback(null);
      }, 500);
    } else {
      setFeedback({ message: 'Wrong bin! Try again ✗', type: 'error' });
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Trash Sort Game - Sorted ${sortedCount} items`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full">
            <Clock className="w-5 h-5" />
            <span>{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Drag or click trash into the correct bin!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Sorted: {sortedCount}</span>
              <span className="text-gray-400">Target: 20</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-lime-400 to-green-500 transition-all"
                style={{ width: `${(sortedCount / 20) * 100}%` }}
              />
            </div>
          </div>

          {/* Current Trash */}
          {currentTrash && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`${currentTrash.color} rounded-3xl p-8 text-center border-4 border-white/30`}
            >
              <div className="text-8xl mb-4">{currentTrash.icon}</div>
              <h3 className="text-white text-2xl">{currentTrash.name}</h3>
            </motion.div>
          )}

          {/* Bins */}
          <div className="grid grid-cols-3 gap-4">
            {bins.map((bin) => (
              <motion.button
                key={bin.type}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleBinClick(bin.type)}
                className={`${bin.color} rounded-2xl p-6 text-white border-4 border-white/30 shadow-xl hover:shadow-2xl transition-all`}
              >
                <div className="text-5xl mb-3">{bin.icon}</div>
                <h4 className="text-white">{bin.name}</h4>
              </motion.button>
            ))}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`${
                  feedback.type === 'success' ? 'bg-green-500' : 'bg-red-500'
                } text-white px-6 py-4 rounded-2xl text-center text-xl font-bold border-4 border-white/30`}
              >
                {feedback.message}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Great job! You sorted ${sortedCount} items correctly!`}
          badge="♻️"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 2. Water the Plants Game
function WaterPlantsGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [plants, setPlants] = useState([
    { id: 1, growth: 0, watered: false, icon: '🌱' },
    { id: 2, growth: 0, watered: false, icon: '🌱' },
    { id: 3, growth: 0, watered: false, icon: '🌱' },
    { id: 4, growth: 0, watered: false, icon: '🌱' },
    { id: 5, growth: 0, watered: false, icon: '🌱' },
    { id: 6, growth: 0, watered: false, icon: '🌱' },
  ]);
  const [gameOver, setGameOver] = useState(false);

  const growthStages = ['🌱', '🌿', '🪴', '🌺', '🌸'];

  const handleWaterPlant = (plantId: number) => {
    setPlants(plants.map(plant => {
      if (plant.id === plantId && plant.growth < 4) {
        const newGrowth = plant.growth + 1;
        const points = 25;
        setScore(prev => prev + points);
        
        if (newGrowth === 4) {
          // Fully grown
          setTimeout(() => {
            if (plants.every(p => p.id === plantId ? newGrowth === 4 : p.growth === 4)) {
              endGame();
            }
          }, 500);
        }
        
        return { ...plant, growth: newGrowth, watered: true };
      }
      return plant;
    }));
  };

  const endGame = () => {
    setGameOver(true);
    const healthyPlants = plants.filter(p => p.growth === 4).length;
    addPoints(score, `Water Plants Game - Grew ${healthyPlants} plants`, 'game', game.icon);
    completeGame();
  };

  const allPlantsGrown = plants.every(p => p.growth === 4);

  useEffect(() => {
    if (allPlantsGrown && !gameOver) {
      endGame();
    }
  }, [plants]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
          <Trophy className="w-5 h-5" />
          <span>{score} pts</span>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Tap plants to water them and watch them grow!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Fully Grown: {plants.filter(p => p.growth === 4).length}/6</span>
              <span className="text-gray-400">Tap to water!</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-400 to-cyan-500 transition-all"
                style={{ width: `${(plants.filter(p => p.growth === 4).length / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* Plants */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {plants.map((plant) => (
              <motion.button
                key={plant.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleWaterPlant(plant.id)}
                disabled={plant.growth === 4}
                className={`${
                  plant.growth === 4 
                    ? 'bg-gradient-to-br from-pink-400 to-rose-500' 
                    : 'bg-gradient-to-br from-green-600 to-teal-600'
                } rounded-2xl p-8 text-white border-4 border-white/30 shadow-xl hover:shadow-2xl transition-all`}
              >
                <motion.div
                  animate={{ scale: plant.watered ? [1, 1.2, 1] : 1 }}
                  className="text-6xl mb-2"
                >
                  {growthStages[plant.growth]}
                </motion.div>
                <div className="text-sm">
                  {plant.growth === 4 ? 'Fully Grown!' : `Growth: ${plant.growth}/4`}
                </div>
                {plant.growth < 4 && (
                  <div className="mt-2 text-2xl">💧</div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message="Beautiful garden! All plants are healthy and blooming!"
          badge="🌺"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 3. Animal Rescue Game
function AnimalRescueGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [rescued, setRescued] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [animals, setAnimals] = useState([
    { id: 1, type: '🦋', saved: false, x: 20, y: 20 },
    { id: 2, type: '🐢', saved: false, x: 60, y: 30 },
    { id: 3, type: '🐠', saved: false, x: 40, y: 60 },
    { id: 4, type: '🦜', saved: false, x: 80, y: 40 },
    { id: 5, type: '🐸', saved: false, x: 30, y: 80 },
    { id: 6, type: '🦎', saved: false, x: 70, y: 70 },
  ]);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameOver]);

  const handleRescue = (animalId: number) => {
    setAnimals(animals.map(animal => {
      if (animal.id === animalId && !animal.saved) {
        const points = 30;
        setScore(prev => prev + points);
        setRescued(prev => prev + 1);
        return { ...animal, saved: true };
      }
      return animal;
    }));
  };

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Animal Rescue - Saved ${rescued} animals`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full">
            <Clock className="w-5 h-5" />
            <span>{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Click animals to rescue them from polluted areas!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Rescued: {rescued}/6</span>
              <span className="text-gray-400">Click to save!</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all"
                style={{ width: `${(rescued / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* Game Area */}
          <div className="relative bg-gradient-to-br from-gray-700 to-gray-800 rounded-3xl h-[400px] border-4 border-white/30 overflow-hidden">
            {/* Pollution overlay */}
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
            
            {/* Animals */}
            {animals.map((animal) => (
              <motion.button
                key={animal.id}
                initial={{ scale: 0 }}
                animate={{ 
                  scale: animal.saved ? 0 : 1,
                  x: animal.saved ? 0 : [0, -10, 10, 0],
                }}
                transition={{ 
                  x: { repeat: Infinity, duration: 2 },
                  scale: { duration: 0.3 }
                }}
                onClick={() => handleRescue(animal.id)}
                className="absolute text-5xl hover:scale-125 transition-transform"
                style={{ left: `${animal.x}%`, top: `${animal.y}%` }}
              >
                {animal.type}
              </motion.button>
            ))}

            {rescued === 6 && (
              <div className="absolute inset-0 flex items-center justify-center bg-green-500/80">
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-3xl">All Animals Rescued!</h3>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Heroic! You rescued ${rescued} animals from pollution!`}
          badge="🦋"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 4. Clean the River Game
function CleanRiverGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [cleaned, setCleaned] = useState(0);
  const [trash, setTrash] = useState([
    { id: 1, type: '🗑️', removed: false, x: 10, y: 20 },
    { id: 2, type: '🥤', removed: false, x: 30, y: 40 },
    { id: 3, type: '🍾', removed: false, x: 50, y: 30 },
    { id: 4, type: '🥫', removed: false, x: 70, y: 50 },
    { id: 5, type: '📦', removed: false, x: 20, y: 70 },
    { id: 6, type: '🛍️', removed: false, x: 60, y: 60 },
    { id: 7, type: '🧃', removed: false, x: 40, y: 80 },
    { id: 8, type: '🗞️', removed: false, x: 80, y: 25 },
  ]);
  const [gameOver, setGameOver] = useState(false);

  const handleCleanTrash = (trashId: number) => {
    setTrash(trash.map(item => {
      if (item.id === trashId && !item.removed) {
        const points = 20;
        setScore(prev => prev + points);
        setCleaned(prev => prev + 1);
        return { ...item, removed: true };
      }
      return item;
    }));
  };

  useEffect(() => {
    if (cleaned === trash.length && !gameOver) {
      setTimeout(() => endGame(), 1000);
    }
  }, [cleaned]);

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Clean River - Removed ${cleaned} trash items`, 'game', game.icon);
    completeGame();
  };

  const riverHealth = (cleaned / trash.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
          <Trophy className="w-5 h-5" />
          <span>{score} pts</span>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Tap trash to clean and restore the river!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* River Health */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">River Health: {Math.round(riverHealth)}%</span>
              <span className="text-gray-400">Cleaned: {cleaned}/{trash.length}</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 transition-all"
                style={{ width: `${riverHealth}%` }}
              />
            </div>
          </div>

          {/* River */}
          <div className="relative bg-gradient-to-b from-blue-300 via-blue-400 to-blue-600 rounded-3xl h-[400px] border-4 border-white/30 overflow-hidden">
            {/* Water waves animation */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute w-full h-full bg-gradient-to-b from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>

            {/* Trash items */}
            {trash.map((item) => !item.removed && (
              <motion.button
                key={item.id}
                initial={{ y: -50 }}
                animate={{ 
                  y: item.removed ? -100 : 0,
                  opacity: item.removed ? 0 : 1,
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  rotate: { repeat: Infinity, duration: 2 },
                  y: { duration: 0.5 },
                }}
                onClick={() => handleCleanTrash(item.id)}
                className="absolute text-4xl hover:scale-125 transition-transform cursor-pointer"
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
              >
                {item.type}
              </motion.button>
            ))}

            {/* Clean river message */}
            {cleaned === trash.length && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-blue-500/80"
              >
                <div className="text-white text-center">
                  <div className="text-6xl mb-4">✨</div>
                  <h3 className="text-3xl">Crystal Clean River!</h3>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message="Amazing! The river is clean and healthy again!"
          badge="💧"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 5. Plant & Grow Challenge
function PlantGrowGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [trees, setTrees] = useState(0);
  const [growing, setGrowing] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [forest, setForest] = useState<Array<{ id: number; stage: number }>>([]);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameOver]);

  const plantTree = () => {
    if (growing) return;
    
    setGrowing(true);
    const newTreeId = Date.now();
    setForest([...forest, { id: newTreeId, stage: 0 }]);

    // Grow tree in stages
    let stage = 0;
    const growthInterval = setInterval(() => {
      stage++;
      if (stage <= 3) {
        setForest(prev => prev.map(tree => 
          tree.id === newTreeId ? { ...tree, stage } : tree
        ));
      } else {
        clearInterval(growthInterval);
        setGrowing(false);
        setTrees(prev => prev + 1);
        const points = 25;
        setScore(prev => prev + points);
      }
    }, 400);
  };

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Plant & Grow - Planted ${trees} trees`, 'game', game.icon);
    completeGame();
  };

  const treeStages = ['🌱', '🌿', '🪴', '🌳'];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full">
            <Clock className="w-5 h-5" />
            <span>{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Plant seeds quickly and watch your forest grow!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Trees Planted: {trees}</span>
              <span className="text-gray-400">Target: 15</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all"
                style={{ width: `${(trees / 15) * 100}%` }}
              />
            </div>
          </div>

          {/* Plant Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={plantTree}
            disabled={growing}
            className={`w-full ${
              growing ? 'bg-gray-600' : 'bg-gradient-to-r from-green-500 to-emerald-500'
            } text-white py-8 rounded-3xl text-2xl border-4 border-white/30 shadow-xl`}
          >
            {growing ? '🌱 Growing...' : '🌳 Plant Tree!'}
          </motion.button>

          {/* Forest */}
          <div className="bg-gradient-to-b from-green-900 to-emerald-950 rounded-3xl p-6 min-h-[300px] border-4 border-white/30">
            <div className="grid grid-cols-5 md:grid-cols-8 gap-3">
              {forest.map((tree) => (
                <motion.div
                  key={tree.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-center text-4xl"
                >
                  {treeStages[tree.stage]}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Wonderful! You planted ${trees} trees and created a thriving forest!`}
          badge="🌲"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// MIDDLE SCHOOL GAMES (Grades 7-9)

// 6. Disaster Safety Quiz
function DisasterQuizGame({ game, onClose, addPoints, completeGame }: any) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const questions = [
    {
      question: "During an earthquake, what should you do?",
      options: ["Run outside immediately", "Drop, Cover, and Hold On", "Stand in a doorway", "Use the elevator"],
      correct: 1,
      type: "earthquake",
      icon: "🌍"
    },
    {
      question: "If there's a flood warning, you should:",
      options: ["Drive through flooded roads", "Move to higher ground", "Stay in the basement", "Wait and see"],
      correct: 1,
      type: "flood",
      icon: "🌊"
    },
    {
      question: "In case of a fire, the best action is:",
      options: ["Hide under the bed", "Stay low and crawl", "Jump from windows", "Collect belongings"],
      correct: 1,
      type: "fire",
      icon: "🔥"
    },
    {
      question: "During a tsunami warning, you should:",
      options: ["Go to the beach to watch", "Move inland and uphill", "Stay in your car", "Go surfing"],
      correct: 1,
      type: "tsunami",
      icon: "🌊"
    },
    {
      question: "What should you NOT do during a thunderstorm?",
      options: ["Stay indoors", "Avoid water", "Stand under a tree", "Unplug electronics"],
      correct: 2,
      type: "storm",
      icon: "⚡"
    },
    {
      question: "The safest place during a tornado is:",
      options: ["Near windows", "Underground or basement", "Top floor", "In your car"],
      correct: 1,
      type: "tornado",
      icon: "🌪️"
    },
    {
      question: "If you smell gas after an earthquake:",
      options: ["Turn on lights to see", "Use your phone inside", "Leave and call from outside", "Light a candle"],
      correct: 2,
      type: "earthquake",
      icon: "💨"
    },
    {
      question: "During a wildfire evacuation:",
      options: ["Leave immediately when told", "Wait to pack everything", "Take photos first", "Return for pets later"],
      correct: 0,
      type: "fire",
      icon: "🔥"
    },
  ];

  const handleAnswer = (answerIndex: number) => {
    if (answered) return;

    setSelectedAnswer(answerIndex);
    setAnswered(true);

    if (answerIndex === questions[currentQuestion].correct) {
      const points = 20;
      setScore(prev => prev + points);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setAnswered(false);
        setSelectedAnswer(null);
      } else {
        endGame();
      }
    }, 1500);
  };

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Disaster Quiz - ${score/20} correct answers`, 'game', game.icon);
    completeGame();
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
          <Trophy className="w-5 h-5" />
          <span>{score} pts</span>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Test your disaster safety knowledge!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Question {currentQuestion + 1}/{questions.length}</span>
              <span className="text-gray-400">{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-400 to-orange-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 border-4 border-white/30">
            <div className="text-6xl mb-4 text-center">{questions[currentQuestion].icon}</div>
            <h3 className="text-white text-xl mb-6 text-center">{questions[currentQuestion].question}</h3>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => {
                const isCorrect = index === questions[currentQuestion].correct;
                const isSelected = index === selectedAnswer;
                
                let bgColor = 'bg-gray-700 hover:bg-gray-600';
                if (answered) {
                  if (isCorrect) {
                    bgColor = 'bg-green-500';
                  } else if (isSelected && !isCorrect) {
                    bgColor = 'bg-red-500';
                  }
                }

                return (
                  <motion.button
                    key={index}
                    whileHover={{ scale: answered ? 1 : 1.02 }}
                    whileTap={{ scale: answered ? 1 : 0.98 }}
                    onClick={() => handleAnswer(index)}
                    disabled={answered}
                    className={`w-full ${bgColor} text-white p-4 rounded-2xl text-left transition-all border-2 border-white/20`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {answered && isCorrect && <Check className="w-6 h-6 text-white" />}
                      {answered && isSelected && !isCorrect && <X className="w-6 h-6 text-white" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`You got ${score/20} out of ${questions.length} correct! Stay safe!`}
          badge="🏅"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 7. Eco Puzzle Builder
function EcoPuzzleGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [grid, setGrid] = useState<string[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [moves, setMoves] = useState(0);

  const elements = ['💧', '💨', '🍃', '♻️', '☀️', '🌳'];

  useEffect(() => {
    generateGrid();
  }, [level]);

  const generateGrid = () => {
    const size = 6;
    const newGrid = [];
    for (let i = 0; i < size * size; i++) {
      newGrid.push(elements[Math.floor(Math.random() * elements.length)]);
    }
    setGrid(newGrid);
  };

  const swapElements = (index1: number, index2: number) => {
    const newGrid = [...grid];
    [newGrid[index1], newGrid[index2]] = [newGrid[index2], newGrid[index1]];
    setGrid(newGrid);
    setMoves(moves + 1);
    
    // Check for matches
    setTimeout(() => checkMatches(newGrid), 100);
  };

  const checkMatches = (currentGrid: string[]) => {
    let matches = 0;
    const size = 6;
    
    // Check horizontal matches
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size - 2; col++) {
        const index = row * size + col;
        if (currentGrid[index] === currentGrid[index + 1] && 
            currentGrid[index] === currentGrid[index + 2]) {
          matches++;
        }
      }
    }
    
    // Check vertical matches
    for (let col = 0; col < size; col++) {
      for (let row = 0; row < size - 2; row++) {
        const index = row * size + col;
        if (currentGrid[index] === currentGrid[index + size] && 
            currentGrid[index] === currentGrid[index + size * 2]) {
          matches++;
        }
      }
    }
    
    if (matches > 0) {
      const points = matches * 30;
      setScore(prev => prev + points);
      
      if (matches >= 3) {
        setLevel(prev => prev + 1);
      }
    }
  };

  const handleSwap = (index: number) => {
    // Swap with right neighbor if exists
    if ((index + 1) % 6 !== 0) {
      swapElements(index, index + 1);
    }
  };

  const endGameNow = () => {
    setGameOver(true);
    addPoints(score, `Eco Puzzle - Level ${level} reached`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-full">
            <Star className="w-5 h-5" />
            <span>Lv {level}</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Match 3+ elements to repair the ecosystem!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Stats */}
          <div className="bg-gray-800/50 rounded-xl p-4 flex justify-between">
            <span className="text-lime-300">Moves: {moves}</span>
            <span className="text-gray-400">Match 3 in a row!</span>
          </div>

          {/* Grid */}
          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 rounded-3xl p-6 border-4 border-white/30">
            <div className="grid grid-cols-6 gap-2">
              {grid.map((element, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSwap(index)}
                  className="bg-gray-700/50 rounded-xl p-3 text-3xl hover:bg-gray-600/50 transition-all border-2 border-white/20"
                >
                  {element}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={generateGrid}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-2xl transition-all"
            >
              🔄 Shuffle
            </button>
            <button
              onClick={endGameNow}
              className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 rounded-2xl transition-all"
            >
              ✓ Finish Game
            </button>
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Great work! You reached level ${level} and made ${moves} moves!`}
          badge="🧩"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 8. Eco-Rescue Drone Simulator
function DroneSimulatorGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [dronePos, setDronePos] = useState({ x: 50, y: 50 });
  const [collected, setCollected] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [items, setItems] = useState([
    { id: 1, type: 'trash', icon: '🗑️', x: 20, y: 30, collected: false, points: 20 },
    { id: 2, type: 'fire', icon: '🔥', x: 70, y: 20, collected: false, points: 30 },
    { id: 3, type: 'animal', icon: '🐕', x: 30, y: 70, collected: false, points: 40 },
    { id: 4, type: 'trash', icon: '🥤', x: 60, y: 60, collected: false, points: 20 },
    { id: 5, type: 'fire', icon: '🔥', x: 40, y: 40, collected: false, points: 30 },
    { id: 6, type: 'animal', icon: '🦜', x: 80, y: 80, collected: false, points: 40 },
  ]);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameOver]);

  useEffect(() => {
    // Check collision with items
    items.forEach(item => {
      if (!item.collected) {
        const distance = Math.sqrt(
          Math.pow(dronePos.x - item.x, 2) + Math.pow(dronePos.y - item.y, 2)
        );
        if (distance < 8) {
          collectItem(item.id);
        }
      }
    });
  }, [dronePos]);

  const moveDrone = (direction: string) => {
    const step = 5;
    setDronePos(prev => {
      let newX = prev.x;
      let newY = prev.y;
      
      if (direction === 'up') newY = Math.max(5, prev.y - step);
      if (direction === 'down') newY = Math.min(95, prev.y + step);
      if (direction === 'left') newX = Math.max(5, prev.x - step);
      if (direction === 'right') newX = Math.min(95, prev.x + step);
      
      return { x: newX, y: newY };
    });
  };

  const collectItem = (itemId: number) => {
    setItems(items.map(item => {
      if (item.id === itemId && !item.collected) {
        setScore(prev => prev + item.points);
        setCollected(prev => prev + 1);
        return { ...item, collected: true };
      }
      return item;
    }));
  };

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Drone Simulator - Collected ${collected} items`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full">
            <Clock className="w-5 h-5" />
            <span>{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Control the drone to collect trash and rescue animals!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Collected: {collected}/6</span>
              <span className="text-gray-400">Use arrow buttons</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all"
                style={{ width: `${(collected / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* Game Area */}
          <div className="relative bg-gradient-to-br from-sky-200 to-blue-300 rounded-3xl h-[400px] border-4 border-white/30 overflow-hidden">
            {/* Drone */}
            <motion.div
              animate={{ x: `${dronePos.x}%`, y: `${dronePos.y}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute text-4xl -translate-x-1/2 -translate-y-1/2"
            >
              🚁
            </motion.div>

            {/* Items */}
            {items.map(item => !item.collected && (
              <motion.div
                key={item.id}
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute text-3xl -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
              >
                {item.icon}
              </motion.div>
            ))}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
            <div></div>
            <button
              onClick={() => moveDrone('up')}
              className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl text-2xl"
            >
              ⬆️
            </button>
            <div></div>
            <button
              onClick={() => moveDrone('left')}
              className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl text-2xl"
            >
              ⬅️
            </button>
            <div className="bg-gray-700 rounded-2xl flex items-center justify-center text-2xl">
              🚁
            </div>
            <button
              onClick={() => moveDrone('right')}
              className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl text-2xl"
            >
              ➡️
            </button>
            <div></div>
            <button
              onClick={() => moveDrone('down')}
              className="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-2xl text-2xl"
            >
              ⬇️
            </button>
            <div></div>
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Mission complete! You collected ${collected} items!`}
          badge="🚁"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 9. Smart Garden Management
function SmartGardenGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [resources, setResources] = useState({ water: 100, sunlight: 100 });
  const [plants, setPlants] = useState([
    { id: 1, name: 'Rose', water: 50, sunlight: 50, health: 100, icon: '🌹' },
    { id: 2, name: 'Tulip', water: 50, sunlight: 50, health: 100, icon: '🌷' },
    { id: 3, name: 'Sunflower', water: 50, sunlight: 50, health: 100, icon: '🌻' },
    { id: 4, name: 'Daisy', water: 50, sunlight: 50, health: 100, icon: '🌼' },
  ]);
  const [gameOver, setGameOver] = useState(false);
  const [day, setDay] = useState(1);

  useEffect(() => {
    // Restore resources each day
    const dayTimer = setInterval(() => {
      setDay(prev => prev + 1);
      setResources({ water: 100, sunlight: 100 });
      
      // Decrease plant needs
      setPlants(prev => prev.map(plant => ({
        ...plant,
        water: Math.max(0, plant.water - 10),
        sunlight: Math.max(0, plant.sunlight - 10),
        health: plant.water > 20 && plant.sunlight > 20 ? Math.min(100, plant.health + 5) : Math.max(0, plant.health - 10)
      })));
    }, 10000); // Every 10 seconds = 1 day

    return () => clearInterval(dayTimer);
  }, []);

  const giveWater = (plantId: number) => {
    if (resources.water >= 10) {
      setResources(prev => ({ ...prev, water: prev.water - 10 }));
      setPlants(prev => prev.map(plant => {
        if (plant.id === plantId) {
          const newWater = Math.min(100, plant.water + 20);
          const points = 10;
          setScore(s => s + points);
          return { ...plant, water: newWater };
        }
        return plant;
      }));
    }
  };

  const giveSunlight = (plantId: number) => {
    if (resources.sunlight >= 10) {
      setResources(prev => ({ ...prev, sunlight: prev.sunlight - 10 }));
      setPlants(prev => prev.map(plant => {
        if (plant.id === plantId) {
          const newSunlight = Math.min(100, plant.sunlight + 20);
          const points = 10;
          setScore(s => s + points);
          return { ...plant, sunlight: newSunlight };
        }
        return plant;
      }));
    }
  };

  const endGameNow = () => {
    setGameOver(true);
    const avgHealth = plants.reduce((sum, p) => sum + p.health, 0) / plants.length;
    addPoints(score, `Smart Garden - ${Math.round(avgHealth)}% avg health`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-full">
            <span>Day {day}</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Manage water and sunlight efficiently!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Resources */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-600 rounded-2xl p-4 border-4 border-white/30">
              <div className="flex items-center gap-2 text-white mb-2">
                <Droplets className="w-6 h-6" />
                <span>Water: {resources.water}%</span>
              </div>
              <div className="h-2 bg-blue-800 rounded-full overflow-hidden">
                <div className="h-full bg-white transition-all" style={{ width: `${resources.water}%` }} />
              </div>
            </div>
            <div className="bg-yellow-500 rounded-2xl p-4 border-4 border-white/30">
              <div className="flex items-center gap-2 text-gray-900 mb-2">
                <Sun className="w-6 h-6" />
                <span>Sunlight: {resources.sunlight}%</span>
              </div>
              <div className="h-2 bg-yellow-700 rounded-full overflow-hidden">
                <div className="h-full bg-white transition-all" style={{ width: `${resources.sunlight}%` }} />
              </div>
            </div>
          </div>

          {/* Plants */}
          <div className="grid grid-cols-2 gap-4">
            {plants.map(plant => (
              <div key={plant.id} className="bg-gradient-to-br from-green-700 to-emerald-800 rounded-2xl p-4 border-4 border-white/30">
                <div className="text-4xl mb-2 text-center">{plant.icon}</div>
                <h4 className="text-white text-center mb-3">{plant.name}</h4>
                
                <div className="space-y-2 mb-3">
                  <div>
                    <div className="flex justify-between text-xs text-white/80 mb-1">
                      <span>Health</span>
                      <span>{plant.health}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${plant.health > 70 ? 'bg-green-400' : plant.health > 40 ? 'bg-yellow-400' : 'bg-red-400'} transition-all`}
                        style={{ width: `${plant.health}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs text-white/80 mb-1">
                      <span>💧</span>
                      <span>{plant.water}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-400 transition-all" style={{ width: `${plant.water}%` }} />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs text-white/80 mb-1">
                      <span>☀️</span>
                      <span>{plant.sunlight}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400 transition-all" style={{ width: `${plant.sunlight}%` }} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => giveWater(plant.id)}
                    disabled={resources.water < 10}
                    className="bg-blue-500 hover:bg-blue-400 disabled:bg-gray-600 text-white py-2 rounded-lg text-sm transition-all"
                  >
                    💧 Water
                  </button>
                  <button
                    onClick={() => giveSunlight(plant.id)}
                    disabled={resources.sunlight < 10}
                    className="bg-yellow-500 hover:bg-yellow-400 disabled:bg-gray-600 text-white py-2 rounded-lg text-sm transition-all"
                  >
                    ☀️ Sun
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={endGameNow}
            className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-2xl transition-all"
          >
            ✓ Finish Garden Management
          </button>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Excellent gardening! You managed the garden for ${day} days!`}
          badge="🌻"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 10. Eco Quiz Matching
function EcoMatchGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [matched, setMatched] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState<number | null>(null);
  const [selectedAction, setSelectedAction] = useState<number | null>(null);

  const pairs = [
    { icon: '☀️', action: 'Solar Energy', id: 1 },
    { icon: '💨', action: 'Wind Power', id: 2 },
    { icon: '♻️', action: 'Recycling', id: 3 },
    { icon: '🌳', action: 'Reforestation', id: 4 },
    { icon: '💧', action: 'Water Conservation', id: 5 },
    { icon: '🚴', action: 'Eco Transport', id: 6 },
  ];

  const [icons, setIcons] = useState(
    pairs.map(p => ({ ...p, matched: false })).sort(() => Math.random() - 0.5)
  );
  const [actions, setActions] = useState(
    pairs.map(p => ({ ...p, matched: false })).sort(() => Math.random() - 0.5)
  );

  useEffect(() => {
    if (selectedIcon !== null && selectedAction !== null) {
      const icon = icons[selectedIcon];
      const action = actions[selectedAction];

      if (icon.id === action.id) {
        // Correct match
        const points = 30;
        setScore(prev => prev + points);
        setMatched(prev => prev + 1);
        
        setIcons(prev => prev.map((item, idx) => 
          idx === selectedIcon ? { ...item, matched: true } : item
        ));
        setActions(prev => prev.map((item, idx) => 
          idx === selectedAction ? { ...item, matched: true } : item
        ));

        if (matched + 1 === pairs.length) {
          setTimeout(() => endGame(), 1000);
        }
      }

      setTimeout(() => {
        setSelectedIcon(null);
        setSelectedAction(null);
      }, 500);
    }
  }, [selectedIcon, selectedAction]);

  const endGame = () => {
    setGameOver(true);
    addPoints(score, `Eco Matching - Matched ${matched} pairs`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
          <Trophy className="w-5 h-5" />
          <span>{score} pts</span>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Match sustainability icons with correct actions!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Progress */}
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex justify-between mb-2">
              <span className="text-lime-300">Matched: {matched}/6</span>
              <span className="text-gray-400">Click to match!</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-400 to-purple-500 transition-all"
                style={{ width: `${(matched / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* Matching Area */}
          <div className="grid grid-cols-2 gap-6">
            {/* Icons Column */}
            <div className="space-y-3">
              <h3 className="text-lime-300 text-center mb-4">Icons</h3>
              {icons.map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: item.matched ? 1 : 1.05 }}
                  whileTap={{ scale: item.matched ? 1 : 0.95 }}
                  onClick={() => !item.matched && setSelectedIcon(index)}
                  disabled={item.matched}
                  className={`w-full ${
                    item.matched 
                      ? 'bg-green-600' 
                      : selectedIcon === index 
                        ? 'bg-purple-600' 
                        : 'bg-gray-700 hover:bg-gray-600'
                  } text-white p-4 rounded-2xl transition-all border-2 border-white/20`}
                >
                  <div className="text-4xl">{item.icon}</div>
                </motion.button>
              ))}
            </div>

            {/* Actions Column */}
            <div className="space-y-3">
              <h3 className="text-lime-300 text-center mb-4">Actions</h3>
              {actions.map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: item.matched ? 1 : 1.05 }}
                  whileTap={{ scale: item.matched ? 1 : 0.95 }}
                  onClick={() => !item.matched && setSelectedAction(index)}
                  disabled={item.matched}
                  className={`w-full ${
                    item.matched 
                      ? 'bg-green-600' 
                      : selectedAction === index 
                        ? 'bg-purple-600' 
                        : 'bg-gray-700 hover:bg-gray-600'
                  } text-white p-4 rounded-2xl transition-all border-2 border-white/20`}
                >
                  <div>{item.action}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message="Perfect matching! You know your sustainability actions!"
          badge="⭐"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// HIGH SCHOOL GAMES (Grades 10-12)

// 11. Eco-Survival Adventure
function EcoSurvivalGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [envHealth, setEnvHealth] = useState(50);
  const [resources, setResources] = useState({ trees: 10, water: 50, energy: 50 });
  const [actions, setActions] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const performAction = (action: string) => {
    setActions(prev => prev + 1);
    
    switch(action) {
      case 'plant':
        setResources(prev => ({ ...prev, trees: prev.trees + 5 }));
        setEnvHealth(prev => Math.min(100, prev + 5));
        setScore(prev => prev + 20);
        break;
      case 'clean':
        setEnvHealth(prev => Math.min(100, prev + 10));
        setScore(prev => prev + 30);
        break;
      case 'solar':
        setResources(prev => ({ ...prev, energy: Math.min(100, prev.energy + 20) }));
        setEnvHealth(prev => Math.min(100, prev + 8));
        setScore(prev => prev + 25);
        break;
      case 'conserve':
        setResources(prev => ({ ...prev, water: Math.min(100, prev.water + 15) }));
        setEnvHealth(prev => Math.min(100, prev + 7));
        setScore(prev => prev + 20);
        break;
    }
  };

  const endGameNow = () => {
    setGameOver(true);
    addPoints(score, `Eco-Survival - ${envHealth}% environment health`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
          <Trophy className="w-5 h-5" />
          <span>{score} pts</span>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Manage environment and restore ecosystem health!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Environment Health */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 border-4 border-white/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-4xl">🌍</div>
              <div className="flex-1">
                <div className="flex justify-between text-white mb-2">
                  <span>Environment Health</span>
                  <span>{envHealth}%</span>
                </div>
                <div className="h-4 bg-green-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${envHealth > 70 ? 'bg-lime-400' : envHealth > 40 ? 'bg-yellow-400' : 'bg-red-400'} transition-all`}
                    style={{ width: `${envHealth}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Resources */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-green-700 rounded-xl p-4 border-2 border-white/30">
              <div className="text-3xl mb-2">🌳</div>
              <div className="text-white">Trees</div>
              <div className="text-2xl text-lime-300">{resources.trees}</div>
            </div>
            <div className="bg-blue-700 rounded-xl p-4 border-2 border-white/30">
              <div className="text-3xl mb-2">💧</div>
              <div className="text-white">Water</div>
              <div className="text-2xl text-cyan-300">{resources.water}%</div>
            </div>
            <div className="bg-yellow-600 rounded-xl p-4 border-2 border-white/30">
              <div className="text-3xl mb-2">⚡</div>
              <div className="text-white">Energy</div>
              <div className="text-2xl text-yellow-300">{resources.energy}%</div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => performAction('plant')}
              className="bg-gradient-to-br from-green-600 to-emerald-700 text-white p-6 rounded-2xl border-4 border-white/30"
            >
              <div className="text-4xl mb-2">🌳</div>
              <div>Plant Trees</div>
              <div className="text-sm opacity-80">+5 Trees, +5% Health</div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => performAction('clean')}
              className="bg-gradient-to-br from-blue-600 to-cyan-700 text-white p-6 rounded-2xl border-4 border-white/30"
            >
              <div className="text-4xl mb-2">🏞️</div>
              <div>Clean Rivers</div>
              <div className="text-sm opacity-80">+10% Health</div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => performAction('solar')}
              className="bg-gradient-to-br from-yellow-600 to-orange-700 text-white p-6 rounded-2xl border-4 border-white/30"
            >
              <div className="text-4xl mb-2">☀️</div>
              <div>Install Solar</div>
              <div className="text-sm opacity-80">+20% Energy, +8% Health</div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => performAction('conserve')}
              className="bg-gradient-to-br from-teal-600 to-blue-700 text-white p-6 rounded-2xl border-4 border-white/30"
            >
              <div className="text-4xl mb-2">💧</div>
              <div>Conserve Water</div>
              <div className="text-sm opacity-80">+15% Water, +7% Health</div>
            </motion.button>
          </div>

          <div className="bg-gray-800/50 rounded-xl p-4 text-center text-gray-400">
            Actions Taken: {actions}
          </div>

          <button
            onClick={endGameNow}
            className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-2xl transition-all"
          >
            ✓ Complete Adventure
          </button>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Great work! Environment health: ${envHealth}%`}
          badge="🌍"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 12. City Defender - Tower Defense (Simplified for demo)
function CityDefenderGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [money, setMoney] = useState(200);
  const [wave, setWave] = useState(1);
  const [cityHealth, setCityHealth] = useState(100);
  const [towers, setTowers] = useState<Array<{ id: number; type: string; x: number; y: number }>>([]);
  const [gameOver, setGameOver] = useState(false);

  const towerTypes = [
    { type: 'solar', name: 'Solar Beam', icon: '☀️', cost: 50, damage: 20 },
    { type: 'wind', name: 'Wind Tornado', icon: '💨', cost: 70, damage: 30 },
    { type: 'water', name: 'Water Purifier', icon: '💧', cost: 60, damage: 25 },
    { type: 'tree', name: 'Tree Shield', icon: '🌳', cost: 40, damage: 15 },
  ];

  const placeTower = (towerType: any, position: number) => {
    if (money >= towerType.cost) {
      setMoney(prev => prev - towerType.cost);
      setTowers(prev => [...prev, {
        id: Date.now(),
        type: towerType.type,
        x: position,
        y: 50
      }]);
      setScore(prev => prev + 20);
    }
  };

  const startWave = () => {
    setWave(prev => prev + 1);
    setScore(prev => prev + 50);
    setMoney(prev => prev + 100);
  };

  const endGameNow = () => {
    setGameOver(true);
    addPoints(score, `City Defender - Wave ${wave}, City ${cityHealth}% health`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full">
            <span>${money}</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Place eco-towers to stop pollution monsters!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* City Health */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-4 border-4 border-white/30">
            <div className="flex justify-between text-white mb-2">
              <span>🏙️ City Health</span>
              <span>{cityHealth}%</span>
            </div>
            <div className="h-4 bg-red-900 rounded-full overflow-hidden">
              <div className="h-full bg-lime-400 transition-all" style={{ width: `${cityHealth}%` }} />
            </div>
          </div>

          {/* Game Area */}
          <div className="relative bg-gradient-to-b from-sky-300 to-green-300 rounded-3xl h-[300px] border-4 border-white/30 overflow-hidden">
            {/* Towers */}
            {towers.map(tower => (
              <div
                key={tower.id}
                className="absolute text-4xl"
                style={{ left: `${tower.x}%`, top: `${tower.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                {towerTypes.find(t => t.type === tower.type)?.icon}
              </div>
            ))}
            
            {/* Info */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-700 text-lg">
              Wave {wave} - {towers.length} Towers Placed
            </div>
          </div>

          {/* Tower Shop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {towerTypes.map((tower, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => placeTower(tower, 20 + idx * 20)}
                disabled={money < tower.cost}
                className={`${
                  money >= tower.cost ? 'bg-gradient-to-br from-cyan-600 to-blue-700' : 'bg-gray-600'
                } text-white p-4 rounded-2xl border-2 border-white/30`}
              >
                <div className="text-3xl mb-2">{tower.icon}</div>
                <div className="text-sm">{tower.name}</div>
                <div className="text-xs opacity-80">${tower.cost}</div>
              </motion.button>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={startWave}
              className="flex-1 bg-red-600 hover:bg-red-500 text-white py-3 rounded-2xl transition-all"
            >
              🌊 Start Wave {wave + 1}
            </button>
            <button
              onClick={endGameNow}
              className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 rounded-2xl transition-all"
            >
              ✓ Finish Defense
            </button>
          </div>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`City defended through wave ${wave}!`}
          badge="🏰"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 13. Climate Time Machine
function TimeMachineGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [co2, setCo2] = useState(50);
  const [deforestation, setDeforestation] = useState(50);
  const [energy, setEnergy] = useState(50);
  const [year, setYear] = useState(2024);
  const [gameOver, setGameOver] = useState(false);

  const calculateFuture = () => {
    const avgScore = (100 - co2 + 100 - deforestation + energy) / 3;
    const points = Math.round(avgScore * 2);
    setScore(points);
    setYear(2024 + Math.round((avgScore / 100) * 76)); // Max year 2100
  };

  const endGameNow = () => {
    calculateFuture();
    setTimeout(() => {
      setGameOver(true);
      addPoints(score, `Time Machine - Earth in ${year}`, 'game', game.icon);
      completeGame();
    }, 1000);
  };

  const getEarthStatus = () => {
    const avgScore = (100 - co2 + 100 - deforestation + energy) / 3;
    if (avgScore > 70) return { icon: '🌍✨', text: 'Thriving Green Planet', color: 'from-green-400 to-emerald-500' };
    if (avgScore > 40) return { icon: '🌍⚠️', text: 'Struggling Planet', color: 'from-yellow-400 to-orange-500' };
    return { icon: '🌍💔', text: 'Critical Planet', color: 'from-red-400 to-orange-500' };
  };

  const status = getEarthStatus();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
          <Trophy className="w-5 h-5" />
          <span>{score} pts</span>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Adjust sliders to see Earth's future!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Future Preview */}
          <div className={`bg-gradient-to-r ${status.color} rounded-3xl p-6 border-4 border-white/30`}>
            <div className="text-6xl mb-3 text-center">{status.icon}</div>
            <h3 className="text-white text-2xl text-center mb-2">Year {year}</h3>
            <p className="text-white/90 text-center">{status.text}</p>
          </div>

          {/* Sliders */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 rounded-2xl p-6 border-2 border-white/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">🏭</div>
                <div className="flex-1">
                  <div className="flex justify-between text-white mb-2">
                    <span>CO₂ Emissions</span>
                    <span>{co2}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={co2}
                    onChange={(e) => {
                      setCo2(Number(e.target.value));
                      calculateFuture();
                    }}
                    className="w-full h-3 bg-gray-700 rounded-full appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border-2 border-white/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">🌳</div>
                <div className="flex-1">
                  <div className="flex justify-between text-white mb-2">
                    <span>Deforestation Rate</span>
                    <span>{deforestation}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={deforestation}
                    onChange={(e) => {
                      setDeforestation(Number(e.target.value));
                      calculateFuture();
                    }}
                    className="w-full h-3 bg-gray-700 rounded-full appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border-2 border-white/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">⚡</div>
                <div className="flex-1">
                  <div className="flex justify-between text-white mb-2">
                    <span>Renewable Energy</span>
                    <span>{energy}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={energy}
                    onChange={(e) => {
                      setEnergy(Number(e.target.value));
                      calculateFuture();
                    }}
                    className="w-full h-3 bg-gray-700 rounded-full appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={endGameNow}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white py-4 rounded-2xl transition-all text-lg"
          >
            🚀 Travel to Future
          </button>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Earth in ${year}: ${status.text}`}
          badge="⏰"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 14. Wildlife Tycoon
function WildlifeTycoonGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [money, setMoney] = useState(500);
  const [happiness, setHappiness] = useState(50);
  const [pollution, setPollution] = useState(50);
  const [habitats, setHabitats] = useState<Array<{ id: number; type: string; animals: number }>>([]);
  const [gameOver, setGameOver] = useState(false);

  const habitatTypes = [
    { type: 'forest', name: 'Forest', icon: '🌲', cost: 100, capacity: 10 },
    { type: 'lake', name: 'Lake', icon: '🏞️', cost: 120, capacity: 8 },
    { type: 'savanna', name: 'Savanna', icon: '🦁', cost: 150, capacity: 12 },
    { type: 'arctic', name: 'Arctic', icon: '🐧', cost: 140, capacity: 6 },
  ];

  const buildHabitat = (habitatType: any) => {
    if (money >= habitatType.cost) {
      setMoney(prev => prev - habitatType.cost);
      setHabitats(prev => [...prev, {
        id: Date.now(),
        type: habitatType.type,
        animals: 0
      }]);
      setScore(prev => prev + 50);
      setHappiness(prev => Math.min(100, prev + 10));
      setPollution(prev => Math.max(0, prev - 5));
    }
  };

  const addAnimals = (habitatId: number) => {
    if (money >= 20) {
      setMoney(prev => prev - 20);
      setHabitats(prev => prev.map(h => 
        h.id === habitatId ? { ...h, animals: h.animals + 1 } : h
      ));
      setScore(prev => prev + 20);
      setHappiness(prev => Math.min(100, prev + 5));
    }
  };

  const endGameNow = () => {
    setGameOver(true);
    const totalAnimals = habitats.reduce((sum, h) => sum + h.animals, 0);
    addPoints(score, `Wildlife Park - ${totalAnimals} animals, ${happiness}% happiness`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full">
            <span>${money}</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Build and manage your eco-park!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-4 border-4 border-white/30">
              <div className="flex justify-between text-white mb-2">
                <span>😊 Happiness</span>
                <span>{happiness}%</span>
              </div>
              <div className="h-3 bg-green-900 rounded-full overflow-hidden">
                <div className="h-full bg-lime-400 transition-all" style={{ width: `${happiness}%` }} />
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-600 to-gray-700 rounded-2xl p-4 border-4 border-white/30">
              <div className="flex justify-between text-white mb-2">
                <span>🏭 Pollution</span>
                <span>{pollution}%</span>
              </div>
              <div className="h-3 bg-gray-900 rounded-full overflow-hidden">
                <div className="h-full bg-red-400 transition-all" style={{ width: `${pollution}%` }} />
              </div>
            </div>
          </div>

          {/* Build Habitats */}
          <div>
            <h3 className="text-lime-300 mb-3">Build Habitats</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {habitatTypes.map((habitat) => (
                <motion.button
                  key={habitat.type}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => buildHabitat(habitat)}
                  disabled={money < habitat.cost}
                  className={`${
                    money >= habitat.cost ? 'bg-gradient-to-br from-orange-600 to-red-700' : 'bg-gray-600'
                  } text-white p-4 rounded-2xl border-2 border-white/30`}
                >
                  <div className="text-3xl mb-2">{habitat.icon}</div>
                  <div className="text-sm">{habitat.name}</div>
                  <div className="text-xs opacity-80">${habitat.cost}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Existing Habitats */}
          {habitats.length > 0 && (
            <div>
              <h3 className="text-lime-300 mb-3">Your Habitats</h3>
              <div className="grid grid-cols-2 gap-4">
                {habitats.map(habitat => {
                  const type = habitatTypes.find(t => t.type === habitat.type);
                  return (
                    <div key={habitat.id} className="bg-gray-800/50 rounded-2xl p-4 border-2 border-white/30">
                      <div className="text-4xl mb-2">{type?.icon}</div>
                      <div className="text-white mb-2">{type?.name}</div>
                      <div className="text-gray-400 text-sm mb-3">Animals: {habitat.animals}/{type?.capacity}</div>
                      <button
                        onClick={() => addAnimals(habitat.id)}
                        disabled={money < 20 || habitat.animals >= (type?.capacity || 0)}
                        className={`w-full ${
                          money >= 20 && habitat.animals < (type?.capacity || 0)
                            ? 'bg-green-600 hover:bg-green-500'
                            : 'bg-gray-600'
                        } text-white py-2 rounded-lg text-sm transition-all`}
                      >
                        Add Animal ($20)
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button
            onClick={endGameNow}
            className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-2xl transition-all"
          >
            ✓ Complete Park
          </button>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Amazing park with ${habitats.reduce((sum, h) => sum + h.animals, 0)} happy animals!`}
          badge="🦁"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// 15. Smart Green City Builder
function GreenCityGame({ game, onClose, addPoints, completeGame }: any) {
  const [score, setScore] = useState(0);
  const [budget, setBudget] = useState(1000);
  const [happiness, setHappiness] = useState(50);
  const [pollution, setPollution] = useState(50);
  const [buildings, setBuildings] = useState<Array<{ id: number; type: string; x: number; y: number }>>([]);
  const [gameOver, setGameOver] = useState(false);

  const buildingTypes = [
    { type: 'solar', name: 'Solar Farm', icon: '☀️', cost: 100, pollutionChange: -10, happinessChange: 5 },
    { type: 'bus', name: 'Electric Bus', icon: '🚌', cost: 80, pollutionChange: -8, happinessChange: 8 },
    { type: 'garden', name: 'Rooftop Garden', icon: '🌿', cost: 60, pollutionChange: -5, happinessChange: 10 },
    { type: 'flood', name: 'Flood Defense', icon: '🌊', cost: 120, pollutionChange: 0, happinessChange: 15 },
    { type: 'purifier', name: 'Air Purifier', icon: '💨', cost: 90, pollutionChange: -12, happinessChange: 7 },
    { type: 'tree', name: 'Tree Park', icon: '🌳', cost: 70, pollutionChange: -7, happinessChange: 12 },
  ];

  const placeBuilding = (buildingType: any) => {
    if (budget >= buildingType.cost) {
      setBudget(prev => prev - buildingType.cost);
      setBuildings(prev => [...prev, {
        id: Date.now(),
        type: buildingType.type,
        x: Math.random() * 80,
        y: Math.random() * 80
      }]);
      setScore(prev => prev + 40);
      setPollution(prev => Math.max(0, prev + buildingType.pollutionChange));
      setHappiness(prev => Math.min(100, prev + buildingType.happinessChange));
    }
  };

  const endGameNow = () => {
    setGameOver(true);
    addPoints(score, `Green City - ${happiness}% happiness, ${100 - pollution}% clean`, 'game', game.icon);
    completeGame();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onClose} className="text-lime-300 hover:text-lime-200">
          ← Back
        </button>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-full">
            <Trophy className="w-5 h-5" />
            <span>{score} pts</span>
          </div>
          <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full">
            <span>${budget}</span>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${game.color} rounded-3xl p-6 text-white border-4 border-white/30`}>
        <h2 className="text-white mb-2">{game.icon} {game.title}</h2>
        <p className="text-white/90">Build a sustainable futuristic city!</p>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          {/* City Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-700 rounded-2xl p-4 border-4 border-white/30">
              <div className="flex justify-between text-white mb-2">
                <span>😊 Happiness</span>
                <span>{happiness}%</span>
              </div>
              <div className="h-3 bg-blue-900 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-300 transition-all" style={{ width: `${happiness}%` }} />
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-4 border-4 border-white/30">
              <div className="flex justify-between text-white mb-2">
                <span>🌱 Clean Air</span>
                <span>{100 - pollution}%</span>
              </div>
              <div className="h-3 bg-green-900 rounded-full overflow-hidden">
                <div className="h-full bg-lime-400 transition-all" style={{ width: `${100 - pollution}%` }} />
              </div>
            </div>
          </div>

          {/* City View */}
          <div className="relative bg-gradient-to-b from-sky-300 via-sky-200 to-green-200 rounded-3xl h-[300px] border-4 border-white/30 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
              <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-green-400 to-transparent"></div>
            </div>

            {/* Buildings */}
            {buildings.map(building => {
              const type = buildingTypes.find(t => t.type === building.type);
              return (
                <motion.div
                  key={building.id}
                  initial={{ scale: 0, y: 50 }}
                  animate={{ scale: 1, y: 0 }}
                  className="absolute text-4xl"
                  style={{ left: `${building.x}%`, top: `${building.y}%` }}
                >
                  {type?.icon}
                </motion.div>
              );
            })}
          </div>

          {/* Building Menu */}
          <div>
            <h3 className="text-lime-300 mb-3">Build Infrastructure</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {buildingTypes.map((building) => (
                <motion.button
                  key={building.type}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => placeBuilding(building)}
                  disabled={budget < building.cost}
                  className={`${
                    budget >= building.cost 
                      ? 'bg-gradient-to-br from-teal-600 to-emerald-700' 
                      : 'bg-gray-600'
                  } text-white p-4 rounded-2xl border-2 border-white/30`}
                >
                  <div className="text-3xl mb-2">{building.icon}</div>
                  <div className="text-sm mb-1">{building.name}</div>
                  <div className="text-xs opacity-80">${building.cost}</div>
                  <div className="text-xs mt-1">
                    {building.pollutionChange < 0 && `🌱 ${Math.abs(building.pollutionChange)}%`}
                    {' '}
                    {building.happinessChange > 0 && `😊 +${building.happinessChange}%`}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <button
            onClick={endGameNow}
            className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white py-4 rounded-2xl transition-all text-lg"
          >
            ✓ Complete City
          </button>
        </div>
      ) : (
        <GameOverScreen
          score={score}
          message={`Magnificent city! ${buildings.length} eco-buildings, ${happiness}% happiness!`}
          badge="🏙️"
          onClose={onClose}
        />
      )}
    </div>
  );
}

// Shared Game Over Screen Component
function GameOverScreen({ score, message, badge, onClose }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-8 text-center border-4 border-white/30">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-8xl mb-4"
        >
          {badge}
        </motion.div>
        <h2 className="text-white text-3xl mb-4">Game Complete!</h2>
        <p className="text-white/90 text-xl mb-6">{message}</p>
        <div className="flex items-center justify-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-6">
          <Trophy className="w-8 h-8 text-white" />
          <span className="text-white text-3xl">{score} Points</span>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full bg-gradient-to-r from-lime-500 to-green-500 hover:from-lime-400 hover:to-green-400 text-white py-4 rounded-2xl transition-all text-lg border-4 border-lime-300"
      >
        ← Back to Games
      </button>
    </motion.div>
  );
}

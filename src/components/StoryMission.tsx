import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle, Sword, Shield, Zap, Heart } from 'lucide-react';

interface StoryMissionProps {
  addPoints: (points: number, description: string, type: string, icon: string) => void;
  completeStory: () => void;
}

export function StoryMission({ addPoints, completeStory }: StoryMissionProps) {
  const [currentMission, setCurrentMission] = useState(0);
  const [currentScene, setCurrentScene] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [warriorHealth, setWarriorHealth] = useState(100);
  const [warriorPower, setWarriorPower] = useState(50);
  const [showMissionComplete, setShowMissionComplete] = useState(false);
  const [completedPoints, setCompletedPoints] = useState(0);
  const [missionPointsEarned, setMissionPointsEarned] = useState(0);
  const [viewingMission, setViewingMission] = useState(false);
  const [completedMissions, setCompletedMissions] = useState<{[key: number]: string}>({});

  // Check if a mission was completed today
  const isMissionAvailable = (missionId: number) => {
    const lastCompleted = completedMissions[missionId];
    if (!lastCompleted) return true;
    
    const lastDate = new Date(lastCompleted);
    const today = new Date();
    const isSameDay = lastDate.toDateString() === today.toDateString();
    
    return !isSameDay; // Mission available if NOT completed today
  };

  // Load completed missions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ecoquest_completed_missions');
    if (saved) {
      setCompletedMissions(JSON.parse(saved));
    }
  }, []);

  // Save completed missions to localStorage
  const saveMissionCompletion = (missionId: number) => {
    const updated = {
      ...completedMissions,
      [missionId]: new Date().toISOString()
    };
    setCompletedMissions(updated);
    localStorage.setItem('ecoquest_completed_missions', JSON.stringify(updated));
  };

  const missions = [
    {
      id: 1,
      title: 'The Pollution Dragon Awakens',
      character: '🐉',
      characterName: 'Smog Dragon',
      villain: true,
      warriorIcon: '⚔️',
      description: 'Battle the Pollution Dragon threatening to cover Earth in toxic smog!',
      color: 'from-gray-600 to-purple-700',
      completed: false,
      scenes: [
        {
          text: "⚔️ ECO WARRIOR! A massive Pollution Dragon has emerged from the factories! Its toxic breath is covering cities in smog. The people are counting on you! Will you face this threat?",
          choices: [
            { text: "⚔️ Draw my Eco Sword! I'll defeat this dragon!", points: 100, correct: true, powerUp: 20 },
            { text: "🛡️ Study the dragon's weakness first", points: 80, correct: true, powerUp: 10 },
            { text: "🏃 Run away in fear", points: 0, correct: false, damage: 20 },
          ],
        },
        {
          text: "🐉 The dragon roars: 'You think you can stop industrial pollution, tiny warrior? I am powered by thousands of factories!' What's your battle strategy?",
          choices: [
            { text: "⚡ Use renewable energy magic to weaken it!", points: 120, correct: true, powerUp: 30 },
            { text: "🌳 Summon the Forest Shield to block its attacks", points: 100, correct: true, powerUp: 20 },
            { text: "💪 Charge directly at the dragon", points: 50, correct: false, damage: 30 },
          ],
        },
        {
          text: "⚔️ The dragon is weakening! You've discovered its weakness - it can't survive in clean air! How will you deliver the final blow?",
          choices: [
            { text: "🌬️ Cast the Great Air Purification Spell!", points: 200, correct: true, victory: true },
            { text: "🌱 Plant 1000 magical trees in an instant!", points: 180, correct: true, victory: true },
            { text: "💥 Attack with all remaining power!", points: 100, correct: true, victory: true },
          ],
        },
      ],
    },
    {
      id: 2,
      title: 'The Ocean Plastic Kraken',
      character: '🦑',
      characterName: 'Plastic Kraken',
      villain: true,
      warriorIcon: '🌊',
      description: 'Dive deep to defeat the monstrous Kraken made entirely of ocean plastic!',
      color: 'from-blue-600 to-cyan-700',
      completed: false,
      scenes: [
        {
          text: "🌊 ECO WARRIOR! The ocean calls for help! A terrifying Kraken made of plastic waste has risen from the depths, strangling marine life with its plastic tentacles! Suit up in your Ocean Armor!",
          choices: [
            { text: "⚔️ Dive into battle immediately!", points: 100, correct: true, powerUp: 20 },
            { text: "🐋 Call upon the whales for assistance", points: 120, correct: true, powerUp: 25 },
            { text: "🏖️ Stay on the beach where it's safe", points: 0, correct: false, damage: 30 },
          ],
        },
        {
          text: "🦑 The Kraken shrieks: 'I am made of millions of bottles and bags! Humans created me! You cannot destroy me!' Its tentacles lash out! What's your move?",
          choices: [
            { text: "♻️ Use the Recycling Blade to cut its tentacles!", points: 130, correct: true, powerUp: 30 },
            { text: "🌀 Create a whirlpool to contain it!", points: 110, correct: true, powerUp: 20 },
            { text: "🔥 Try to burn the plastic", points: 30, correct: false, damage: 40 },
          ],
        },
        {
          text: "⚔️ Victory is near! The Kraken is dissolving into recyclable pieces! But it makes one last desperate attack! How do you finish it?",
          choices: [
            { text: "🌊 Summon the Ocean Cleanup Wave!", points: 220, correct: true, victory: true },
            { text: "🐢 Command all sea creatures to push it to shore!", points: 200, correct: true, victory: true },
            { text: "♻️ Transform it all into reusable materials!", points: 240, correct: true, victory: true },
          ],
        },
      ],
    },
    {
      id: 3,
      title: 'The Deforestation Giant',
      character: '🪓',
      characterName: 'Timber Titan',
      villain: true,
      warriorIcon: '🌳',
      description: 'Stop the colossal giant that destroys entire forests with each step!',
      color: 'from-green-700 to-emerald-800',
      completed: false,
      scenes: [
        {
          text: "🌳 ECO WARRIOR! The forest is under siege! The Timber Titan, a 100-foot giant with axes for hands, is cutting down ancient trees! Animals are fleeing! Your Forest Guardian powers activate!",
          choices: [
            { text: "⚔️ Grow a massive vine to climb and fight!", points: 110, correct: true, powerUp: 25 },
            { text: "🦊 Organize the forest animals for defense!", points: 130, correct: true, powerUp: 30 },
            { text: "📢 Try to reason with the giant", points: 60, correct: false, damage: 25 },
          ],
        },
        {
          text: "🪓 The Titan booms: 'More wood! More profit! Nature means nothing to me!' He swings his axe-hands at you! Quick decision needed!",
          choices: [
            { text: "🌱 Rapidly grow super-strong bamboo shields!", points: 140, correct: true, powerUp: 35 },
            { text: "🌳 Make the trees fight back with magic!", points: 160, correct: true, powerUp: 40 },
            { text: "💨 Dodge and hope for the best", points: 40, correct: false, damage: 35 },
          ],
        },
        {
          text: "⚔️ The Titan is falling! The forest spirits are with you! One final strike to save the ancient woods! Choose wisely!",
          choices: [
            { text: "🌲 Summon the Great Reforestation Tsunami!", points: 250, correct: true, victory: true },
            { text: "🌍 Call upon Mother Earth's ultimate power!", points: 280, correct: true, victory: true },
            { text: "🌳 Transform his axes into tree-planting tools!", points: 230, correct: true, victory: true },
          ],
        },
      ],
    },
    {
      id: 4,
      title: 'The Carbon Demon Emperor',
      character: '👿',
      characterName: 'Emperor Carbonox',
      villain: true,
      warriorIcon: '🔥',
      description: 'Face the ultimate enemy - the demon lord of greenhouse gases!',
      color: 'from-red-700 to-orange-800',
      completed: false,
      scenes: [
        {
          text: "🔥 ECO WARRIOR! This is it - the FINAL BATTLE! Emperor Carbonox, lord of all CO2 emissions, has appeared! The planet is heating up! Earth's fate rests on your shoulders!",
          choices: [
            { text: "⚔️ This ends NOW! Ready my Climate Blade!", points: 150, correct: true, powerUp: 40 },
            { text: "🌍 Channel the power of all nature!", points: 170, correct: true, powerUp: 50 },
            { text: "😰 The enemy is too powerful...", points: 0, correct: false, damage: 50 },
          ],
        },
        {
          text: "👿 Carbonox laughs: 'Foolish warrior! I control the very atmosphere! Every car, every factory feeds my power! You're just ONE person!' How do you respond?",
          choices: [
            { text: "🌍 'I fight for BILLIONS! Feel their power!'", points: 180, correct: true, powerUp: 60 },
            { text: "⚡ Unleash the Renewable Energy Storm!", points: 200, correct: true, powerUp: 70 },
            { text: "🌳 Summon every tree on Earth to help!", points: 190, correct: true, powerUp: 65 },
          ],
        },
        {
          text: "⚔️ The final moment! Carbonox is surrounded by your eco-power! The planet's temperature is dropping! Ice caps are reforming! FINISH HIM!",
          choices: [
            { text: "🌍 ULTIMATE ECO STRIKE: PLANET PURIFICATION!", points: 300, correct: true, victory: true },
            { text: "⚡ LEGENDARY MOVE: ZERO CARBON BLAST!", points: 320, correct: true, victory: true },
            { text: "🌳 FINAL SKILL: GLOBAL REFORESTATION WAVE!", points: 280, correct: true, victory: true },
          ],
        },
      ],
    },
    {
      id: 5,
      title: 'The Waste Wasteland Warlord',
      character: '🗑️',
      characterName: 'Garbage King',
      villain: true,
      warriorIcon: '♻️',
      description: 'Challenge the ruler of the wasteland made of humanity\'s trash!',
      color: 'from-amber-700 to-yellow-800',
      completed: false,
      scenes: [
        {
          text: "♻️ ECO WARRIOR! You've entered the Wasteland - mountains of trash as far as the eye can see! The Garbage King sits on his throne of landfill, commanding an army of litter! Ready for battle?",
          choices: [
            { text: "⚔️ Yes! I'll clean this mess!", points: 120, correct: true, powerUp: 30 },
            { text: "♻️ Activate my Recycling Powers!", points: 140, correct: true, powerUp: 35 },
            { text: "🤢 This smell is too much!", points: 20, correct: false, damage: 30 },
          ],
        },
        {
          text: "🗑️ The Garbage King roars: 'You cannot recycle what humans endlessly produce! For every bag you clean, they make ten more!' Prove him wrong!",
          choices: [
            { text: "💚 'Then I'll teach them to reduce and reuse!'", points: 160, correct: true, powerUp: 45 },
            { text: "♻️ Transform all trash into resources!", points: 180, correct: true, powerUp: 50 },
            { text: "🔥 Just burn it all", points: 30, correct: false, damage: 40 },
          ],
        },
        {
          text: "⚔️ The wasteland is transforming! Your eco-magic is working! Trash is becoming gardens! The Garbage King is weakening! Final blow!",
          choices: [
            { text: "♻️ ULTIMATE RECYCLING REVOLUTION!", points: 260, correct: true, victory: true },
            { text: "🌱 ZERO WASTE WORLD TRANSFORMATION!", points: 290, correct: true, victory: true },
            { text: "🌍 CIRCULAR ECONOMY MEGA STRIKE!", points: 270, correct: true, victory: true },
          ],
        },
      ],
    },
  ];

  const mission = missions[currentMission];
  const scene = mission.scenes[currentScene];
  const totalScenes = mission.scenes.length;
  const progress = ((currentScene + 1) / totalScenes) * 100;

  const handleChoice = (choiceIndex: number) => {
    const choice = scene.choices[choiceIndex];
    setSelectedChoice(choiceIndex);
    
    // Track points earned in this mission
    if (choice.correct) {
      setMissionPointsEarned(prev => prev + choice.points);
      if (choice.powerUp) {
        setWarriorPower(Math.min(100, warriorPower + choice.powerUp));
      }
    } else {
      if (choice.damage) {
        setWarriorHealth(Math.max(0, warriorHealth - choice.damage));
      }
    }

    setTimeout(() => {
      if (currentScene < mission.scenes.length - 1) {
        setCurrentScene(currentScene + 1);
        setSelectedChoice(null);
      } else {
        // Mission complete - show completion screen
        if (choice.correct && choice.victory) {
          setShowMissionComplete(true);
        }
      }
    }, 2000);
  };

  const handleMissionComplete = () => {
    // Add all mission points to total
    addPoints(missionPointsEarned, `Completed ${mission.title}`, 'story', '⚔️');
    
    // Reset for next mission
    setShowMissionComplete(false);
    setMissionPointsEarned(0);
    setCurrentScene(0);
    setSelectedChoice(null);
    setWarriorHealth(100);
    setWarriorPower(50);
    setViewingMission(false);
    saveMissionCompletion(mission.id);
  };

  const resetMission = () => {
    setCurrentScene(0);
    setSelectedChoice(null);
    setWarriorHealth(100);
    setWarriorPower(50);
    setMissionPointsEarned(0);
    setShowMissionComplete(false);
    setViewingMission(true);
  };

  return (
    <div className="space-y-6">
      {/* Mission Complete Screen */}
      {showMissionComplete && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={handleMissionComplete}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-8 max-w-2xl w-full text-center shadow-2xl border-4 border-white"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="text-9xl mb-6"
              >
                🏆
              </motion.div>
              
              <h2 className="text-white text-4xl mb-4">Mission Complete!</h2>
              <p className="text-white/90 text-xl mb-6">
                {mission.title} - Defeated!
              </p>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 border-2 border-white/40">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-3xl mb-2">⚔️</div>
                    <div className="text-gray-600 text-sm">Mission</div>
                    <div className="text-gray-900 text-xl">Success!</div>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="text-3xl mb-2">🎯</div>
                    <div className="text-gray-600 text-sm">Total Points</div>
                    <div className="text-gray-900 text-xl">+{missionPointsEarned}</div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-4 text-white">
                  <p className="mb-2">🌍 You've protected Earth from {mission.characterName}!</p>
                  <p className="text-sm text-white/90">Your heroic actions have made the planet safer and cleaner!</p>
                </div>
              </div>

              <button
                onClick={handleMissionComplete}
                className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:shadow-lg transition-all text-lg"
              >
                Return to Missions
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl border-4 border-red-400">
        <div className="absolute top-0 right-0 text-8xl opacity-20">⚔️</div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center border-2 border-white/40">
              <Sword className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white">Eco Warrior Story Missions</h2>
              <p className="text-white/90">Battle pollution monsters and save planet Earth!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Warrior Stats */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-4 text-white shadow-lg border-4 border-red-300">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-5 h-5" />
            <span>Warrior Health</span>
          </div>
          <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: `${warriorHealth}%` }}
              animate={{ width: `${warriorHealth}%` }}
              className="h-full bg-gradient-to-r from-red-300 to-red-500 rounded-full"
            />
          </div>
          <div className="text-right text-sm mt-1">{warriorHealth}/100 HP</div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 text-white shadow-lg border-4 border-blue-300">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5" />
            <span>Eco Power</span>
          </div>
          <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: `${warriorPower}%` }}
              animate={{ width: `${warriorPower}%` }}
              className="h-full bg-gradient-to-r from-yellow-300 to-orange-500 rounded-full"
            />
          </div>
          <div className="text-right text-sm mt-1">{warriorPower}/100 Power</div>
        </div>
      </div>

      {/* Mission Selector */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {missions.map((m, index) => {
          const isAvailable = isMissionAvailable(m.id);
          return (
            <motion.button
              key={m.id}
              whileHover={{ scale: isAvailable ? 1.02 : 1 }}
              whileTap={{ scale: isAvailable ? 0.98 : 1 }}
              onClick={() => {
                if (isAvailable) {
                  setCurrentMission(index);
                  resetMission();
                }
              }}
              disabled={!isAvailable}
              className={`text-left bg-white rounded-2xl p-5 shadow-lg border-4 transition-all ${
                !isAvailable
                  ? 'opacity-50 border-gray-300 cursor-not-allowed'
                  : currentMission === index
                  ? 'border-red-500 shadow-xl ring-4 ring-red-200'
                  : 'border-gray-200 hover:border-red-300'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-4xl">{m.character}</div>
                <div className="text-3xl">{m.warriorIcon}</div>
                {!isAvailable && <div className="text-2xl">🔒</div>}
              </div>
              <h4 className="text-gray-800 mb-2">{m.title}</h4>
              <p className="text-sm text-gray-600 mb-3">{m.description}</p>
              {!isAvailable && (
                <div className="bg-orange-100 border-2 border-orange-300 rounded-xl px-3 py-2 mb-2">
                  <p className="text-xs text-orange-700">🕐 Battle completed! Come back tomorrow for a new challenge!</p>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Sword className="w-4 h-4 text-red-600" />
                <span className="text-red-600">Battle Mission</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-lg border-4 border-red-200">
        <div className="flex items-center justify-between mb-2 text-sm text-gray-600">
          <span className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Battle Progress
          </span>
          <span>Scene {currentScene + 1} of {totalScenes}</span>
        </div>
        <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className={`h-full bg-gradient-to-r ${mission.color} rounded-full transition-all shadow-lg`}
          />
        </div>
      </div>

      {/* Story Scene - Only show when viewing a mission */}
      {viewingMission && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentMission}-${currentScene}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`bg-gradient-to-br ${mission.color} rounded-3xl p-8 text-white relative overflow-hidden min-h-[500px] shadow-2xl border-4 border-white/20`}
          >
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 right-10 text-9xl animate-pulse">{mission.character}</div>
              <div className="absolute bottom-10 left-10 text-9xl animate-pulse">{mission.warriorIcon}</div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px]">⚔️</div>
            </div>

            <div className="relative z-10">
              {/* Battle Banner */}
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-red-600/80 backdrop-blur-sm px-6 py-3 rounded-2xl mb-6 text-center border-4 border-red-400"
              >
                <div className="flex items-center justify-center gap-4">
                  <div className="text-5xl">{mission.warriorIcon}</div>
                  <div className="text-2xl">VS</div>
                  <div className="text-5xl">{mission.character}</div>
                </div>
                <div className="text-xl mt-2">{mission.title}</div>
              </motion.div>

              {/* Dialogue Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-black/40 backdrop-blur-md rounded-2xl p-6 mb-6 border-4 border-white/30"
              >
                <p className="text-white text-lg leading-relaxed">
                  {scene.text}
                </p>
              </motion.div>

              {/* Battle Choices */}
              <div className="space-y-3">
                {scene.choices.map((choice, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    onClick={() => selectedChoice === null && handleChoice(index)}
                    disabled={selectedChoice !== null}
                    className={`w-full text-left p-5 rounded-xl transition-all flex items-center justify-between group border-4 ${
                      selectedChoice === null
                        ? 'bg-white/20 hover:bg-white/30 cursor-pointer border-white/30 hover:border-white/60'
                        : selectedChoice === index
                        ? choice.correct
                          ? 'bg-green-500 ring-4 ring-green-300 border-green-600 shadow-2xl'
                          : 'bg-red-500 ring-4 ring-red-300 border-red-600 shadow-2xl'
                        : 'bg-white/10 opacity-50 border-white/10'
                    }`}
                  >
                    <span className="text-white flex-1 text-lg">{choice.text}</span>
                    {selectedChoice === index && choice.correct && (
                      <div className="flex items-center gap-3 text-white">
                        {choice.powerUp && (
                          <div className="flex items-center gap-1 bg-yellow-500 px-3 py-1 rounded-full">
                            <Zap className="w-4 h-4" />
                            <span className="text-sm">+{choice.powerUp}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 bg-green-600 px-3 py-1 rounded-full">
                          <span className="text-sm">+{choice.points} pts</span>
                        </div>
                        <CheckCircle className="w-6 h-6" />
                      </div>
                    )}
                    {selectedChoice === index && !choice.correct && choice.damage && (
                      <div className="flex items-center gap-2 text-white">
                        <div className="flex items-center gap-1 bg-red-700 px-3 py-1 rounded-full">
                          <Heart className="w-4 h-4" />
                          <span className="text-sm">-{choice.damage} HP</span>
                        </div>
                      </div>
                    )}
                    {selectedChoice === null && (
                      <ArrowRight className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Victory Message */}
              {currentScene === totalScenes - 1 && selectedChoice !== null && scene.choices[selectedChoice].correct && scene.choices[selectedChoice].victory && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-8 text-center border-4 border-yellow-300 shadow-2xl"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-8xl mb-4"
                  >
                    🏆
                  </motion.div>
                  <h2 className="text-gray-900 text-3xl mb-3">VICTORY!</h2>
                  <p className="text-gray-800 text-xl mb-4">
                    {mission.characterName} has been defeated!
                  </p>
                  <p className="text-gray-700 mb-6">
                    You've saved Earth from {mission.title}! The planet is safer because of your courage!
                  </p>
                  <div className="flex items-center justify-center gap-4 text-gray-900">
                    <div className="bg-white rounded-xl px-6 py-3 shadow-lg">
                      <div className="text-2xl">+{scene.choices[selectedChoice].points}</div>
                      <div className="text-sm">Points Earned</div>
                    </div>
                    <div className="bg-white rounded-xl px-6 py-3 shadow-lg">
                      <div className="text-2xl">{mission.warriorIcon}</div>
                      <div className="text-sm">Eco Warrior</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Instructions when no mission is selected */}
      {!viewingMission && (
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-3xl p-12 text-center border-4 border-orange-200">
          <div className="text-8xl mb-4">⚔️</div>
          <h3 className="text-gray-800 text-2xl mb-4">Choose Your Battle!</h3>
          <p className="text-gray-600 text-lg mb-2">
            Select a mission above to begin your epic eco-warrior journey
          </p>
          <p className="text-gray-500">
            Face pollution monsters, make critical decisions, and save planet Earth!
          </p>
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border-4 border-orange-200">
        <h3 className="text-gray-800 mb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-orange-600" />
          Eco Warrior Guide
        </h3>
        <ul className="space-y-2 text-gray-700">
          <li>• You are Earth's last hope against pollution monsters!</li>
          <li>• Wrong choices will damage your warrior's health</li>
          <li>• Correct choices boost your Eco Power and earn massive points</li>
          <li>• Each villain represents a real environmental threat</li>
          <li>• Complete all missions to become the Ultimate Eco Warrior!</li>
          <li>• Your choices teach real solutions to pollution problems</li>
        </ul>
      </div>
    </div>
  );
}
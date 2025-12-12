import React, { useState, useEffect } from 'react';
import { BookOpen, Play, CheckCircle, Lock, Award, ArrowRight, Video, FileText, Activity, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AIVideoPlayer } from './AIVideoPlayer';

interface LearningModulesProps {
  addPoints: (points: number) => void;
  earnBadge: (badgeId: number) => void;
  completeModule: () => void;
}

export function LearningModules({ addPoints, earnBadge, completeModule }: LearningModulesProps) {
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [moduleProgress, setModuleProgress] = useState<{ [key: number]: number }>({});
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [completedQuizzes, setCompletedQuizzes] = useState<{[key: number]: string}>({});

  // Load completed quizzes from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ecoquest_completed_quizzes');
    if (saved) {
      setCompletedQuizzes(JSON.parse(saved));
    }
  }, []);

  // Reload completed quizzes when returning to module list
  useEffect(() => {
    if (selectedModule === null) {
      const saved = localStorage.getItem('ecoquest_completed_quizzes');
      if (saved) {
        setCompletedQuizzes(JSON.parse(saved));
      }
    }
  }, [selectedModule]);

  // Reload completed quizzes when returning to module list
  useEffect(() => {
    if (selectedModule === null) {
      const saved = localStorage.getItem('ecoquest_completed_quizzes');
      if (saved) {
        setCompletedQuizzes(JSON.parse(saved));
      }
    }
  }, [selectedModule]);

  // Check if a quiz was completed today
  const isQuizAvailable = (moduleId: number) => {
    const lastCompleted = completedQuizzes[moduleId];
    if (!lastCompleted) return true;
    
    const lastDate = new Date(lastCompleted);
    const today = new Date();
    const isSameDay = lastDate.toDateString() === today.toDateString();
    
    return !isSameDay; // Quiz available if NOT completed today
  };

  // Save quiz completion
  const saveQuizCompletion = (moduleId: number) => {
    const updated = {
      ...completedQuizzes,
      [moduleId]: new Date().toISOString()
    };
    setCompletedQuizzes(updated);
    localStorage.setItem('ecoquest_completed_quizzes', JSON.stringify(updated));
  };

  // Get daily quiz questions - rotates based on day of year
  const getDailyQuizQuestions = (allQuestions: any[], moduleId: number) => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const seed = dayOfYear + moduleId;
    
    // Shuffle based on day
    const shuffled = [...allQuestions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = ((seed + i) * 7) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled.slice(0, 3); // Return 3 questions for today
  };

  const modules = [
    {
      id: 1,
      title: 'Climate Change Basics',
      description: 'Understanding global warming and its impacts',
      icon: '🌍',
      color: 'from-blue-400 to-cyan-500',
      locked: false,
      video: 'Introduction to Climate Change',
      videoDuration: '12:45',
      videoUrl: 'https://example.com/climate-video',
      content: {
        story: 'Meet Terra, a climate scientist who discovers alarming changes in Earth\'s temperature. Join her journey to understand why our planet is warming and what we can do about it.',
        sections: [
          {
            title: 'What is Climate Change?',
            text: 'Climate change refers to long-term shifts in temperatures and weather patterns. Since the 1800s, human activities have been the main driver of climate change, primarily due to burning fossil fuels like coal, oil, and gas.',
            effect: 'This causes Earth\'s temperature to rise, leading to melting ice caps, rising sea levels, and extreme weather events like hurricanes and droughts.'
          },
          {
            title: 'The Greenhouse Effect',
            text: 'Greenhouse gases trap heat in our atmosphere, like a blanket around Earth. While some greenhouse effect is natural and necessary, too much causes global warming.',
            effect: 'Extra greenhouse gases from cars, factories, and power plants make the Earth warmer than it should be, disrupting nature\'s balance.'
          },
          {
            title: 'Real-World Impacts',
            text: 'Rising temperatures cause ice caps to melt, sea levels to rise, and weather patterns to change. This affects ecosystems, wildlife, and human communities worldwide.',
            effect: 'Polar bears lose their homes, coastal cities flood, crops fail from droughts, and extreme storms become more common and dangerous.'
          }
        ],
        quiz: [
          {
            question: 'What is the main cause of current climate change?',
            answers: ['Natural cycles', 'Human activities', 'Volcanic eruptions', 'Solar flares'],
            correct: 1,
            explanation: 'Human activities, especially burning fossil fuels, are the primary cause of current climate change.'
          },
          {
            question: 'What do greenhouse gases do?',
            answers: ['Cool the planet', 'Trap heat in the atmosphere', 'Create oxygen', 'Block sunlight'],
            correct: 1,
            explanation: 'Greenhouse gases trap heat in Earth\'s atmosphere, creating a warming effect.'
          },
          {
            question: 'Which of these is NOT a greenhouse gas?',
            answers: ['Carbon dioxide', 'Methane', 'Oxygen', 'Water vapor'],
            correct: 2,
            explanation: 'Oxygen is not a greenhouse gas. CO2, methane, and water vapor all trap heat.'
          }
        ]
      }
    },
    {
      id: 2,
      title: 'Water Conservation',
      description: 'Protecting our most precious resource',
      icon: '💧',
      color: 'from-cyan-400 to-blue-500',
      locked: false,
      video: 'The Water Cycle and Conservation',
      videoDuration: '8:30',
      videoUrl: 'https://example.com/water-video',
      content: {
        story: 'Splash the water drop takes you on an adventure through the water cycle, showing why every drop matters and how we can save this precious resource.',
        sections: [
          {
            title: 'Water: A Limited Resource',
            text: 'Only 3% of Earth\'s water is freshwater, and most of it is frozen in ice caps. Less than 1% is available for humans, plants, and animals to use.',
            effect: 'This means water is incredibly precious. Wasting it affects everyone - from crops that feed us to animals in the wild.'
          },
          {
            title: 'The Water Cycle',
            text: 'Water continuously moves through evaporation, condensation, precipitation, and collection. This cycle has been working for billions of years, but pollution and climate change are affecting it.',
            effect: 'When we pollute water or change the climate, we disrupt this natural cycle, causing droughts in some places and floods in others.'
          },
          {
            title: 'Daily Water Usage',
            text: 'An average person uses 80-100 gallons of water per day! Showers, toilets, and washing machines are the biggest water users in homes.',
            effect: 'Simple actions like shorter showers, fixing leaks, and turning off taps can save thousands of gallons per year!'
          }
        ],
        quiz: [
          {
            question: 'What percentage of Earth\'s water is available for human use?',
            answers: ['50%', '25%', 'Less than 1%', '10%'],
            correct: 2,
            explanation: 'Less than 1% of Earth\'s water is freshwater available for human use!'
          },
          {
            question: 'What is the first step of the water cycle?',
            answers: ['Precipitation', 'Evaporation', 'Condensation', 'Collection'],
            correct: 1,
            explanation: 'Evaporation is when water turns from liquid to vapor, starting the cycle.'
          },
          {
            question: 'How much water does the average person use per day?',
            answers: ['20 gallons', '50 gallons', '80-100 gallons', '200 gallons'],
            correct: 2,
            explanation: 'The average person uses 80-100 gallons of water daily!'
          }
        ]
      }
    },
    {
      id: 3,
      title: 'Renewable Energy',
      description: 'Clean power for a sustainable future',
      icon: '⚡',
      color: 'from-yellow-400 to-orange-500',
      locked: false,
      video: 'Types of Renewable Energy',
      videoDuration: '15:20',
      videoUrl: 'https://example.com/energy-video',
      content: {
        story: 'Bolt the energy expert shows you how the sun, wind, and water can power our world without polluting it. Discover the amazing technology making this possible!',
        sections: [
          {
            title: 'What is Renewable Energy?',
            text: 'Renewable energy comes from sources that naturally replenish, like sunlight, wind, rain, and geothermal heat. Unlike fossil fuels, they never run out and don\'t pollute.',
            interactive: 'Compare: See the difference between renewable and non-renewable energy sources.'
          },
          {
            title: 'Types of Renewable Energy',
            text: 'Solar panels capture sunlight, wind turbines harness wind power, hydroelectric dams use flowing water, and geothermal systems tap Earth\'s heat. Each works best in different locations.',
            interactive: 'Match Game: Connect each energy type to where it works best!'
          },
          {
            title: 'Benefits for Our Planet',
            text: 'Renewable energy produces zero greenhouse gas emissions, reduces air pollution, creates jobs, and helps fight climate change. It\'s getting cheaper every year!',
            interactive: 'Simulation: Build your own renewable energy grid for a city.'
          }
        ],
        quiz: [
          {
            question: 'Which is NOT a renewable energy source?',
            answers: ['Solar', 'Wind', 'Natural gas', 'Hydroelectric'],
            correct: 2,
            explanation: 'Natural gas is a fossil fuel, not renewable. It will eventually run out.'
          },
          {
            question: 'What do solar panels convert into electricity?',
            answers: ['Wind', 'Sunlight', 'Water', 'Heat from Earth'],
            correct: 1,
            explanation: 'Solar panels convert sunlight directly into electricity using photovoltaic cells.'
          },
          {
            question: 'What is a major benefit of renewable energy?',
            answers: ['It\'s always expensive', 'It pollutes the air', 'Zero greenhouse gas emissions', 'It uses lots of water'],
            correct: 2,
            explanation: 'Renewable energy produces zero greenhouse gas emissions, making it clean!'
          }
        ]
      }
    },
    {
      id: 4,
      title: 'Plastic Pollution',
      description: 'Understanding and reducing plastic waste',
      icon: '♻️',
      color: 'from-green-400 to-emerald-500',
      locked: false,
      video: 'The Journey of Plastic',
      videoDuration: '10:15',
      videoUrl: 'https://example.com/plastic-video',
      content: {
        story: 'Follow a plastic bottle from creation to ocean, and learn why plastic is both useful and harmful. Discover alternatives that can save marine life and our planet.',
        sections: [
          {
            title: 'The Plastic Problem',
            text: 'Since 1950, humans have created 8.3 billion tons of plastic. Only 9% has been recycled. Most ends up in landfills or oceans, where it takes 450+ years to decompose.',
            interactive: 'Timeline: See how long different plastics take to break down.'
          },
          {
            title: 'Microplastics Everywhere',
            text: 'Plastic breaks into tiny pieces called microplastics. They\'re in our oceans, soil, air, and even our food and water. Scientists are still studying their health effects.',
            interactive: 'Microscope View: Discover microplastics in everyday items.'
          },
          {
            title: 'Solutions and Alternatives',
            text: 'Reduce, reuse, and recycle! Use reusable bags, bottles, and containers. Choose products with less packaging. Support companies using biodegradable alternatives.',
            interactive: 'Challenge: Replace 5 plastic items in your life with sustainable alternatives!'
          }
        ],
        quiz: [
          {
            question: 'What percentage of plastic has been recycled?',
            answers: ['50%', '30%', '9%', '75%'],
            correct: 2,
            explanation: 'Only about 9% of all plastic ever made has been recycled!'
          },
          {
            question: 'How long does a plastic bottle take to decompose?',
            answers: ['10 years', '50 years', '450+ years', '1000 years'],
            correct: 2,
            explanation: 'Plastic bottles take over 450 years to decompose in nature!'
          },
          {
            question: 'What are microplastics?',
            answers: ['Very small plastic pieces', 'Recycled plastic', 'Biodegradable plastic', 'Plastic bags'],
            correct: 0,
            explanation: 'Microplastics are tiny plastic pieces that form when plastic breaks down.'
          }
        ]
      }
    },
    {
      id: 5,
      title: 'Biodiversity & Ecosystems',
      description: 'Protecting life on Earth',
      icon: '🦋',
      color: 'from-purple-400 to-pink-500',
      locked: false,
      video: 'Web of Life: Ecosystems Explained',
      videoDuration: '13:50',
      videoUrl: 'https://example.com/biodiversity-video',
      content: {
        story: 'Luna the butterfly guides you through interconnected ecosystems, showing how every plant, animal, and organism depends on each other for survival.',
        sections: [
          {
            title: 'What is Biodiversity?',
            text: 'Biodiversity is the variety of all life on Earth - plants, animals, fungi, and microorganisms. It includes genetic diversity, species diversity, and ecosystem diversity.',
            interactive: 'Explore: Click through different biomes to see their unique biodiversity.'
          },
          {
            title: 'Why Biodiversity Matters',
            text: 'Healthy ecosystems provide clean air, fresh water, food, medicine, and climate regulation. When species disappear, entire ecosystems can collapse.',
            interactive: 'Simulation: Remove species from an ecosystem and watch what happens!'
          },
          {
            title: 'Threats and Conservation',
            text: 'Habitat loss, climate change, pollution, and invasive species threaten biodiversity. We can help by protecting habitats, reducing waste, and supporting conservation efforts.',
            interactive: 'Action Plan: Create your own local conservation project!'
          }
        ],
        quiz: [
          {
            question: 'What does biodiversity mean?',
            answers: ['Only animal species', 'Variety of all life on Earth', 'Only plants', 'Only insects'],
            correct: 1,
            explanation: 'Biodiversity means the variety of ALL life on Earth, including plants, animals, and microorganisms.'
          },
          {
            question: 'What do healthy ecosystems provide?',
            answers: ['Only food', 'Only water', 'Clean air, water, food, and climate regulation', 'Nothing important'],
            correct: 2,
            explanation: 'Healthy ecosystems provide many essential services including clean air, water, food, and climate regulation!'
          },
          {
            question: 'What is a major threat to biodiversity?',
            answers: ['Too many trees', 'Habitat loss', 'Clean water', 'Fresh air'],
            correct: 1,
            explanation: 'Habitat loss is one of the biggest threats to biodiversity worldwide.'
          }
        ]
      }
    }
  ];

  const handleStartModule = (moduleId: number) => {
    setSelectedModule(moduleId);
  };

  const handleCompleteSection = (moduleId: number) => {
    const module = modules.find(m => m.id === moduleId);
    if (!module) return;

    const totalSections = module.content.sections.length + module.content.quiz.length;
    const currentProgress = moduleProgress[moduleId] || 0;
    const newProgress = Math.min(currentProgress + 1, totalSections);
    
    setModuleProgress({ ...moduleProgress, [moduleId]: newProgress });

    if (newProgress >= totalSections) {
      if (!completedModules.includes(moduleId)) {
        setCompletedModules([...completedModules, moduleId]);
        addPoints(120);
        earnBadge(moduleId);
        completeModule();
      }
    }
  };

  if (selectedModule) {
    const module = modules.find(m => m.id === selectedModule);
    if (!module) return null;

    return (
      <ModuleContent
        module={module}
        onComplete={() => handleCompleteSection(selectedModule)}
        onBack={() => setSelectedModule(null)}
        progress={moduleProgress[selectedModule] || 0}
        isCompleted={completedModules.includes(selectedModule)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-lime-500/30 border-4 border-lime-500">
        <div className="absolute top-0 right-0 text-8xl opacity-20">📚</div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-lime-500/20 rounded-xl flex items-center justify-center border-2 border-lime-500">
              <BookOpen className="w-6 h-6 text-lime-300" />
            </div>
            <div>
              <h2 className="text-lime-300">Learning Modules</h2>
              <p className="text-gray-400">Interactive lessons with videos and quizzes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => {
          const progress = moduleProgress[module.id] || 0;
          const totalSections = module.content.sections.length + module.content.quiz.length;
          const progressPercent = (progress / totalSections) * 100;
          const isCompleted = completedModules.includes(module.id);
          
          // Check if quiz was completed today - if so, show 100% and lock
          const isQuizCompletedToday = isQuizAvailable(module.id) === false;

          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 ${
                module.locked ? 'border-gray-600 opacity-50' : 
                isQuizCompletedToday ? 'border-yellow-500' :
                'border-lime-500 hover:border-lime-400'
              } transition-all ${!module.locked && !isQuizCompletedToday && 'hover:scale-105 cursor-pointer'}`}
              onClick={() => !module.locked && handleStartModule(module.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${module.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white`}>
                  {module.icon}
                </div>
                {module.locked && <Lock className="w-5 h-5 text-gray-500" />}
                {isQuizCompletedToday && <Lock className="w-6 h-6 text-yellow-400" />}
                {isCompleted && !isQuizCompletedToday && <CheckCircle className="w-6 h-6 text-lime-400" />}
              </div>
              <h3 className="text-lime-300 mb-2">{module.title}</h3>
              <p className="text-gray-400 mb-4">{module.description}</p>
              
              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>Progress</span>
                  <span>{isQuizCompletedToday ? '100' : Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full h-2 bg-green-950 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${isQuizCompletedToday ? 'from-yellow-400 to-orange-400' : module.color} rounded-full transition-all`}
                    style={{ width: `${isQuizCompletedToday ? 100 : progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Locked until tomorrow message */}
              {isQuizCompletedToday && (
                <div className="mb-3 bg-yellow-500/10 border-2 border-yellow-500 rounded-xl p-3">
                  <p className="text-yellow-300 text-sm text-center">
                    🔒 Completed! New quiz tomorrow
                  </p>
                </div>
              )}

              <button
                disabled={module.locked || isQuizCompletedToday}
                className={`w-full py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                  module.locked
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : isQuizCompletedToday
                    ? 'bg-yellow-500/20 text-yellow-300 border-2 border-yellow-500 cursor-not-allowed'
                    : isCompleted
                    ? 'bg-lime-500/20 text-lime-300 border-2 border-lime-500'
                    : 'bg-gradient-to-r from-lime-400 to-green-500 text-gray-900 border-2 border-lime-600 hover:shadow-lg'
                }`}
              >
                {isQuizCompletedToday ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>100% Complete</span>
                  </>
                ) : isCompleted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Review Module</span>
                  </>
                ) : progress > 0 ? (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Continue</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Start Learning</span>
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Tips */}
      <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 border-4 border-lime-500">
        <h3 className="text-lime-300 mb-3">💡 Learning Tips</h3>
        <ul className="space-y-2 text-gray-400">
          <li>• Watch the video introduction for each module</li>
          <li>• Try all interactive activities to understand concepts better</li>
          <li>• Complete the quiz at the end to earn points and badges</li>
          <li>• Review modules anytime to refresh your knowledge</li>
        </ul>
      </div>
    </div>
  );
}

function ModuleContent({ module, onComplete, onBack, progress, isCompleted }: any) {
  const [currentSection, setCurrentSection] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [completedQuizzes, setCompletedQuizzes] = useState<{[key: number]: string}>({});
  const [dailyQuestions, setDailyQuestions] = useState<any[]>([]);

  const totalSections = module.content.sections.length;
  const isLastSection = currentSection === totalSections - 1;

  // Check if quiz was completed today (helper for useEffect)
  const checkQuizCompletedToday = (quizzes: any) => {
    const lastCompleted = quizzes[module.id];
    if (!lastCompleted) return false;
    
    const lastDate = new Date(lastCompleted);
    const today = new Date();
    return lastDate.toDateString() === today.toDateString();
  };

  // Load completed quizzes and get today's questions
  useEffect(() => {
    const saved = localStorage.getItem('ecoquest_completed_quizzes');
    let savedQuizzes = {};
    if (saved) {
      savedQuizzes = JSON.parse(saved);
      setCompletedQuizzes(savedQuizzes);
    }

    // Get today's 3 questions
    const questions = getDailyQuizQuestions(module.content.quiz, module.id);
    setDailyQuestions(questions);

    // Load saved quiz progress for this module
    const savedProgress = localStorage.getItem(`ecoquest_quiz_progress_${module.id}`);
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      // Only restore if it's from today and quiz isn't completed
      const progressDate = new Date(progress.timestamp);
      const today = new Date();
      if (progressDate.toDateString() === today.toDateString() && !checkQuizCompletedToday(savedQuizzes)) {
        setQuizStarted(progress.quizStarted || false);
        setCurrentQuestion(progress.currentQuestion || 0);
        setQuizScore(progress.quizScore || 0);
        setCurrentSection(progress.currentSection || 0);
      } else {
        // Clear old progress
        localStorage.removeItem(`ecoquest_quiz_progress_${module.id}`);
      }
    }
  }, [module.id]);

  // Save quiz progress whenever it changes
  useEffect(() => {
    if (quizStarted || currentSection > 0) {
      const progressData = {
        quizStarted,
        currentQuestion,
        quizScore,
        currentSection,
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem(`ecoquest_quiz_progress_${module.id}`, JSON.stringify(progressData));
    }
  }, [quizStarted, currentQuestion, quizScore, currentSection, module.id]);

  // Get daily quiz questions - rotates based on day of year
  const getDailyQuizQuestions = (allQuestions: any[], moduleId: number) => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const seed = dayOfYear + moduleId;
    
    // Shuffle based on day
    const shuffled = [...allQuestions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = ((seed + i) * 7) % (i + 1);
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled.slice(0, 3); // Return 3 questions for today
  };

  // Check if quiz was completed today
  const isQuizCompletedToday = () => {
    const lastCompleted = completedQuizzes[module.id];
    if (!lastCompleted) return false;
    
    const lastDate = new Date(lastCompleted);
    const today = new Date();
    return lastDate.toDateString() === today.toDateString();
  };

  // Save quiz completion
  const saveQuizCompletion = () => {
    const updated = {
      ...completedQuizzes,
      [module.id]: new Date().toISOString()
    };
    setCompletedQuizzes(updated);
    localStorage.setItem('ecoquest_completed_quizzes', JSON.stringify(updated));
    // Clear the in-progress state since quiz is completed
    localStorage.removeItem(`ecoquest_quiz_progress_${module.id}`);
  };

  const handleNextSection = () => {
    if (isLastSection) {
      // Check if quiz is available
      if (isQuizCompletedToday()) {
        return; // Don't start quiz if already completed today
      }
      setQuizStarted(true);
    } else {
      setCurrentSection(currentSection + 1);
    }
  };

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const question = dailyQuestions[currentQuestion];
    
    if (answerIndex === question.correct) {
      setQuizScore(quizScore + 1);
    }

    setTimeout(() => {
      if (currentQuestion < dailyQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        // Quiz completed - save completion and show results
        saveQuizCompletion();
        onComplete();
        setShowResults(true);
        // Automatically return to modules list after showing results for 4 seconds
        setTimeout(() => {
          onBack();
        }, 4000);
      }
    }, 2000);
  };

  // Show results after quiz completion
  if (showResults) {
    const percentage = (quizScore / dailyQuestions.length) * 100;
    
    return (
      <div className="space-y-6">
        <div className={`bg-gradient-to-br ${module.color} rounded-3xl p-8 text-white text-center shadow-xl border-4 border-white`}>
          <div className="text-6xl mb-4">{percentage === 100 ? '🏆' : percentage >= 70 ? '🎉' : '👏'}</div>
          <h2 className="text-white mb-2">Quiz Complete - 100%!</h2>
          <p className="text-white/90 mb-4">You scored {quizScore} out of {dailyQuestions.length}</p>
          <div className="text-5xl mb-6">{Math.round(percentage)}%</div>
          {percentage === 100 && <p className="text-white/90 text-lg mb-2">🎖️ Perfect Score! Badge Unlocked!</p>}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4 border-2 border-white/30">
            <p className="text-white/90">✅ Module 100% Completed!</p>
            <p className="text-white/80 text-sm mt-2">🔒 Quiz locked until tomorrow with new questions!</p>
          </div>
          <p className="text-white/80 text-sm">Returning to modules...</p>
          <button
            onClick={onBack}
            className="mt-6 bg-white/20 text-white px-8 py-3 rounded-xl hover:bg-white/30 transition-all border-2 border-white/30"
          >
            Back to Modules
          </button>
        </div>
      </div>
    );
  }

  // Show quiz questions
  if (quizStarted) {
    if (!dailyQuestions[currentQuestion]) {
      return null; // Safety check
    }
    
    const question = dailyQuestions[currentQuestion];
    
    return (
      <div className="space-y-6">
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-4 border-lime-500">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lime-300">{module.title} Quiz</h3>
            <span className="text-gray-400">Question {currentQuestion + 1}/{dailyQuestions.length}</span>
          </div>
        </div>

        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gradient-to-br ${module.color} rounded-3xl p-8 text-white shadow-xl border-4 border-white`}
        >
          <h3 className="text-white text-2xl mb-6">{question.question}</h3>
          <div className="space-y-3">
            {question.answers.map((answer: string, index: number) => (
              <button
                key={index}
                onClick={() => selectedAnswer === null && handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  selectedAnswer === null
                    ? 'bg-white/20 hover:bg-white/30 border-2 border-white/30'
                    : selectedAnswer === index
                    ? index === question.correct
                      ? 'bg-green-500 ring-4 ring-green-300 border-2 border-white'
                      : 'bg-red-500 ring-4 ring-red-300 border-2 border-white'
                    : index === question.correct
                    ? 'bg-green-500 ring-4 ring-green-300 border-2 border-white'
                    : 'bg-white/10 border-2 border-white/10'
                }`}
              >
                <span className="text-white">{answer}</span>
              </button>
            ))}
          </div>
          <AnimatePresence>
            {selectedAnswer !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30"
              >
                <p className="text-white">{question.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    );
  }

  const section = module.content.sections[currentSection];

  // Show quiz locked message if quiz was completed today
  if (isLastSection && isQuizCompletedToday()) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-4 border-lime-500">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="text-lime-300 hover:text-lime-400 transition-all"
            >
              ← Back to Modules
            </button>
            <div className="text-gray-400">
              Quiz Completed Today
            </div>
          </div>
        </div>

        {/* Locked Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`bg-gradient-to-br ${module.color} rounded-3xl p-12 text-center shadow-xl border-4 border-white`}
        >
          <div className="text-8xl mb-6">🔒</div>
          <h2 className="text-white text-3xl mb-4">Quiz Completed - 100%!</h2>
          <p className="text-white/90 text-xl mb-6">
            You've already completed today's quiz for this module!
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 border-2 border-white/30">
            <p className="text-white text-lg mb-2">✅ Module Progress: 100%</p>
            <p className="text-white/80">
              Come back tomorrow for 3 brand new questions!
            </p>
          </div>
          <button
            onClick={onBack}
            className="bg-white/20 text-white px-8 py-4 rounded-xl hover:bg-white/30 transition-all border-2 border-white/30 text-lg"
          >
            ← Back to Modules
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-4 border-lime-500">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-lime-300 hover:text-lime-400 transition-all"
          >
            ← Back to Modules
          </button>
          <div className="text-gray-400">
            Section {currentSection + 1} of {totalSections}
          </div>
        </div>
      </div>

      {/* MoModulule IntIntroductionoduction */}
      {currentSection === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-8 text-center shadow-xl border-4 border-lime-500"
        >
          <div className="text-6xl mb-4">{module.icon}</div>
          <h2 className="text-lime-300 mb-4">{module.title}</h2>
          <p className="text-gray-400 mb-6">{module.content.story}</p>
        </motion.div>
      )}

      {/* Content Section */}
      <motion.div
        key={currentSection}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-4 border-lime-500">
          <h3 className="text-lime-300 text-2xl mb-4">{section.title}</h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">{section.text}</p>
          
          <div className="bg-lime-500/10 border-2 border-lime-500 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-lime-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-lime-300 mb-2">💡 Real-World Effect</h4>
                <p className="text-gray-300">{section.effect || section.interactive}</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleNextSection}
          className="w-full bg-gradient-to-r from-lime-400 to-green-500 text-gray-900 py-4 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 border-2 border-lime-600"
        >
          <span>{isLastSection ? 'Start Quiz' : 'Next Section'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
}
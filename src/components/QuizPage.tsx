import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, CheckCircle, XCircle, Trophy } from 'lucide-react';

interface QuizPageProps {
  addPoints: (points: number, description: string, type: string, icon: string) => void;
  earnBadge: (badgeId: number) => void;
}

export function QuizPage({ addPoints, earnBadge }: QuizPageProps) {
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(false);

  // Get current day of week (0-6, where 0 is Sunday)
  const getDayOfWeek = () => {
    return new Date().getDay();
  };

  // Map days to specific quizzes (2 quizzes per day)
  const getDailyQuizzes = () => {
    const day = getDayOfWeek();
    const dailyQuizMap = [
      ['water', 'energy'],      // Sunday
      ['plastic', 'climate'],   // Monday
      ['biodiversity', 'waste'],// Tuesday
      ['water', 'plastic'],     // Wednesday
      ['energy', 'climate'],    // Thursday
      ['biodiversity', 'water'],// Friday
      ['waste', 'energy']       // Saturday
    ];
    return dailyQuizMap[day];
  };

  const quizzes = [
    {
      id: 'water',
      title: 'Water Conservation',
      description: 'Test your knowledge about water saving',
      icon: '💧',
      color: 'from-blue-400 to-cyan-500',
      questions: [
        {
          question: 'What percentage of Earth\'s water is freshwater available for human use?',
          answers: ['70%', '25%', 'Less than 1%', '50%'],
          correct: 2,
          explanation: 'Only about 3% of Earth\'s water is freshwater, and most of it is frozen in glaciers! Less than 1% is available for us.'
        },
        {
          question: 'How much water can a leaky faucet waste per day?',
          answers: ['10 gallons', '50 gallons', '100 gallons', '200 gallons'],
          correct: 1,
          explanation: 'A leaky faucet can waste up to 50 gallons of water per day! Fix those drips!'
        },
        {
          question: 'Which uses more water: a 5-minute shower or a bath?',
          answers: ['Shower', 'Bath', 'Same amount', 'Depends on the tub'],
          correct: 1,
          explanation: 'A bath typically uses more water (about 70 gallons) than a 5-minute shower (about 25 gallons).'
        },
        {
          question: 'What is the best time to water plants?',
          answers: ['Noon', 'Early morning', 'Late afternoon', 'Midnight'],
          correct: 1,
          explanation: 'Early morning is best! Less water evaporates, and plants have time to dry before evening.'
        },
        {
          question: 'How long should you run the tap while brushing teeth?',
          answers: ['The whole time', 'Just to rinse', 'Half the time', 'It doesn\'t matter'],
          correct: 1,
          explanation: 'Turn off the tap while brushing! Only run water to rinse. This saves 4 gallons per brush!'
        }
      ]
    },
    {
      id: 'energy',
      title: 'Renewable Energy',
      description: 'Learn about clean energy sources',
      icon: '⚡',
      color: 'from-yellow-400 to-orange-500',
      questions: [
        {
          question: 'Which is the most widely used renewable energy source globally?',
          answers: ['Solar', 'Wind', 'Hydropower', 'Geothermal'],
          correct: 2,
          explanation: 'Hydropower is the most widely used renewable energy source, generating about 16% of global electricity.'
        },
        {
          question: 'What does solar power convert into electricity?',
          answers: ['Wind', 'Sunlight', 'Water', 'Heat'],
          correct: 1,
          explanation: 'Solar panels convert sunlight directly into electricity through photovoltaic cells.'
        },
        {
          question: 'Which renewable energy works best at night?',
          answers: ['Solar', 'Wind', 'Tidal', 'Biomass'],
          correct: 1,
          explanation: 'Wind energy can work 24/7, including at night when solar panels cannot generate electricity.'
        },
        {
          question: 'What makes renewable energy "renewable"?',
          answers: ['It\'s cheap', 'It never runs out', 'It\'s fast', 'It\'s loud'],
          correct: 1,
          explanation: 'Renewable energy sources naturally replenish and never run out, unlike fossil fuels.'
        },
        {
          question: 'Which country leads in solar energy production?',
          answers: ['USA', 'China', 'Germany', 'India'],
          correct: 1,
          explanation: 'China is the world leader in solar energy production and installation.'
        }
      ]
    },
    {
      id: 'plastic',
      title: 'Plastic Pollution',
      description: 'Fight plastic waste',
      icon: '♻️',
      color: 'from-green-400 to-emerald-500',
      questions: [
        {
          question: 'How long does a plastic bottle take to decompose?',
          answers: ['10 years', '50 years', '450 years', '1000 years'],
          correct: 2,
          explanation: 'Plastic bottles can take up to 450 years to decompose! That\'s why reducing plastic is so important.'
        },
        {
          question: 'What is the best alternative to plastic bags?',
          answers: ['Paper bags', 'Reusable cloth bags', 'Biodegradable plastic', 'Thicker plastic bags'],
          correct: 1,
          explanation: 'Reusable cloth bags are the most sustainable alternative as they can be used thousands of times.'
        },
        {
          question: 'What percentage of plastic ever produced has been recycled?',
          answers: ['9%', '30%', '50%', '70%'],
          correct: 0,
          explanation: 'Only about 9% of all plastic ever produced has been recycled. We must do better!'
        },
        {
          question: 'What are microplastics?',
          answers: ['Tiny plastic pieces', 'Small bottles', 'Plastic toys', 'Recycled plastic'],
          correct: 0,
          explanation: 'Microplastics are tiny plastic pieces (less than 5mm) that pollute our oceans and enter the food chain.'
        },
        {
          question: 'Which item takes longest to decompose?',
          answers: ['Plastic bag', 'Plastic bottle', 'Styrofoam cup', 'Plastic straw'],
          correct: 2,
          explanation: 'Styrofoam can take up to 1 million years to decompose! It never fully breaks down.'
        }
      ]
    },
    {
      id: 'climate',
      title: 'Climate Change',
      description: 'Understanding our changing planet',
      icon: '🌍',
      color: 'from-indigo-400 to-purple-500',
      questions: [
        {
          question: 'What is the main greenhouse gas causing climate change?',
          answers: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
          correct: 1,
          explanation: 'Carbon dioxide (CO2) is the primary greenhouse gas driving climate change, mainly from burning fossil fuels.'
        },
        {
          question: 'How much has global temperature risen since 1880?',
          answers: ['0.5°C', '1.1°C', '3°C', '5°C'],
          correct: 1,
          explanation: 'Global average temperature has risen about 1.1°C since 1880, causing significant climate impacts.'
        },
        {
          question: 'Which absorbs more CO2: forests or oceans?',
          answers: ['Forests', 'Oceans', 'Both equal', 'Neither'],
          correct: 1,
          explanation: 'Oceans absorb about 25% of CO2 emissions, more than forests. But both are crucial!'
        },
        {
          question: 'What is the Paris Agreement goal?',
          answers: ['Stop all emissions', 'Limit warming to 1.5°C', 'Plant more trees', 'Ban fossil fuels'],
          correct: 1,
          explanation: 'The Paris Agreement aims to limit global warming to well below 2°C, preferably 1.5°C above pre-industrial levels.'
        },
        {
          question: 'Which sector produces the most greenhouse gases?',
          answers: ['Transportation', 'Energy production', 'Agriculture', 'Industry'],
          correct: 1,
          explanation: 'Energy production (electricity and heat) produces about 25% of global greenhouse gas emissions.'
        }
      ]
    },
    {
      id: 'biodiversity',
      title: 'Biodiversity & Wildlife',
      description: 'Protecting Earth\'s species',
      icon: '🦋',
      color: 'from-pink-400 to-rose-500',
      questions: [
        {
          question: 'How many species are estimated to exist on Earth?',
          answers: ['1 million', '8.7 million', '100 million', '500 million'],
          correct: 1,
          explanation: 'Scientists estimate there are about 8.7 million species on Earth, but most haven\'t been discovered yet!'
        },
        {
          question: 'What percentage of species face extinction?',
          answers: ['5%', '12%', '25%', '40%'],
          correct: 2,
          explanation: 'About 25% of assessed species are threatened with extinction due to human activities.'
        },
        {
          question: 'Which biome has the most biodiversity?',
          answers: ['Desert', 'Tundra', 'Tropical rainforest', 'Ocean'],
          correct: 2,
          explanation: 'Tropical rainforests contain over half of Earth\'s plant and animal species despite covering only 6% of land!'
        },
        {
          question: 'What are pollinators important for?',
          answers: ['Making honey', '75% of food crops', 'Making flowers pretty', 'Just for fun'],
          correct: 1,
          explanation: 'Pollinators like bees help produce 75% of the world\'s food crops. They\'re essential for food security!'
        },
        {
          question: 'What is an ecosystem?',
          answers: ['Just plants', 'Just animals', 'All living things in an area', 'Only water areas'],
          correct: 2,
          explanation: 'An ecosystem includes all living organisms and their physical environment interacting as a system.'
        }
      ]
    },
    {
      id: 'waste',
      title: 'Waste Management',
      description: 'Reduce, Reuse, Recycle',
      icon: '🗑️',
      color: 'from-amber-400 to-yellow-500',
      questions: [
        {
          question: 'What does "reduce" mean in the 3 R\'s?',
          answers: ['Recycle more', 'Use less stuff', 'Reuse items', 'Throw away less'],
          correct: 1,
          explanation: '"Reduce" means using less stuff in the first place - the most effective way to minimize waste!'
        },
        {
          question: 'Which material can be recycled indefinitely?',
          answers: ['Paper', 'Plastic', 'Glass', 'Wood'],
          correct: 2,
          explanation: 'Glass can be recycled endlessly without losing quality. Plastic degrades each time it\'s recycled.'
        },
        {
          question: 'What is composting?',
          answers: ['Burning trash', 'Breaking down organic waste', 'Recycling plastic', 'Burying garbage'],
          correct: 1,
          explanation: 'Composting is the natural process of breaking down organic waste into nutrient-rich soil.'
        },
        {
          question: 'How much of household waste can be composted?',
          answers: ['10%', '30%', '50%', '70%'],
          correct: 1,
          explanation: 'About 30% of household waste is organic and can be composted instead of going to landfills!'
        },
        {
          question: 'What happens to food waste in landfills?',
          answers: ['It disappears', 'Produces methane gas', 'Becomes soil', 'Nothing'],
          correct: 1,
          explanation: 'Food waste in landfills produces methane, a greenhouse gas 25 times more potent than CO2!'
        }
      ]
    }
  ];

  const handleStartQuiz = (quizId: string) => {
    setSelectedQuiz(quizId);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setPointsAwarded(false);
  };

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const quiz = quizzes.find(q => q.id === selectedQuiz)!;
    const question = quiz.questions[currentQuestion];
    
    if (answerIndex === question.correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < quiz.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  const getCurrentQuiz = () => quizzes.find(q => q.id === selectedQuiz);

  if (selectedQuiz && showResult) {
    const quiz = getCurrentQuiz()!;
    const percentage = (score / quiz.questions.length) * 100;
    const points = Math.round(percentage * 2);
    
    // Only award points once
    if (!pointsAwarded) {
      addPoints(points, `Completed ${quiz.title} Quiz`, 'quiz', '🧠');
      setPointsAwarded(true);
      
      if (percentage === 100) {
        earnBadge(quiz.id === 'water' ? 2 : quiz.id === 'energy' ? 4 : 3);
      }
    }

    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="space-y-6"
      >
        <div className={`bg-gradient-to-br ${quiz.color} rounded-3xl p-8 text-white text-center shadow-xl border-4 border-white`}>
          <div className="text-6xl mb-4">
            {percentage === 100 ? '🏆' : percentage >= 80 ? '🎉' : percentage >= 60 ? '👏' : '💪'}
          </div>
          <h2 className="text-white mb-2">Quiz Complete!</h2>
          <p className="text-white/90 mb-4">You scored {score} out of {quiz.questions.length}</p>
          <div className="text-4xl mb-6">{Math.round(percentage)}%</div>
          <div className="bg-white/20 px-6 py-3 rounded-full inline-block mb-6 border-2 border-white/30">
            +{points} Points Earned!
          </div>
          {percentage === 100 && (
            <p className="text-white/90 mb-4">🎖️ Perfect Score! Badge Unlocked!</p>
          )}
          {percentage < 60 && (
            <p className="text-white/90 mb-4">💡 Review the material and try again to improve your score!</p>
          )}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => handleStartQuiz(selectedQuiz)}
              className="bg-white text-gray-800 px-6 py-3 rounded-xl hover:shadow-lg transition-all"
            >
              Try Again
            </button>
            <button
              onClick={() => setSelectedQuiz(null)}
              className="bg-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/30 transition-all border-2 border-white/30"
            >
              Back to Quizzes
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  if (selectedQuiz) {
    const quiz = getCurrentQuiz()!;
    const question = quiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

    return (
      <div className="space-y-6">
        <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-4 border-lime-500">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lime-300">{quiz.title}</h3>
            <span className="text-gray-400">Question {currentQuestion + 1}/{quiz.questions.length}</span>
          </div>
          <div className="w-full h-2 bg-green-950 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${quiz.color} rounded-full transition-all`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gradient-to-br ${quiz.color} rounded-3xl p-8 text-white shadow-xl border-4 border-white`}
        >
          <h3 className="text-white text-2xl mb-6">{question.question}</h3>
          <div className="space-y-3">
            {question.answers.map((answer, index) => (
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
                <div className="flex items-center justify-between">
                  <span className="text-white">{answer}</span>
                  {selectedAnswer !== null && (
                    index === question.correct ? (
                      <CheckCircle className="w-6 h-6 text-white" />
                    ) : selectedAnswer === index ? (
                      <XCircle className="w-6 h-6 text-white" />
                    ) : null
                  )}
                </div>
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

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-lime-500/30 border-4 border-lime-500">
        <div className="absolute top-0 right-0 text-8xl opacity-20">🧠</div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-lime-500/20 rounded-xl flex items-center justify-center border-2 border-lime-500">
              <Brain className="w-6 h-6 text-lime-300" />
            </div>
            <div>
              <h2 className="text-lime-300">Daily Quizzes</h2>
              <p className="text-gray-400">Today's environmental knowledge challenges</p>
            </div>
          </div>
          <div className="mt-3 bg-lime-500/20 backdrop-blur-sm rounded-xl p-3 border-2 border-lime-500/40">
            <p className="text-lime-200 text-sm">
              🗓️ {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][getDayOfWeek()]} Special - 
              {' '}Two new quizzes available today! Come back tomorrow for different challenges!
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {quizzes
          .filter(quiz => getDailyQuizzes().includes(quiz.id))
          .map((quiz, index) => (
          <motion.div
            key={quiz.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-4 border-lime-500 hover:border-lime-400 transition-all"
          >
            <div className={`w-20 h-20 bg-gradient-to-br ${quiz.color} rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-lg border-2 border-white`}>
              {quiz.icon}
            </div>
            <h3 className="text-lime-300 mb-2">{quiz.title}</h3>
            <p className="text-gray-400 mb-4">{quiz.description}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500">{quiz.questions.length} Questions</span>
              <span className="text-lime-400">Up to 200 pts</span>
            </div>
            <button
              onClick={() => handleStartQuiz(quiz.id)}
              className="w-full bg-gradient-to-r from-lime-400 to-green-500 text-gray-900 py-3 rounded-xl hover:shadow-lg transition-all border-2 border-lime-600 hover:scale-105"
            >
              Start Quiz
            </button>
          </motion.div>
        ))}
      </div>

      <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 border-4 border-lime-500">
        <h3 className="text-lime-300 mb-3">📝 Daily Quiz System</h3>
        <ul className="space-y-2 text-gray-400">
          <li>• Two fresh quizzes are available each day</li>
          <li>• Each quiz has 5 questions covering different aspects of the topic</li>
          <li>• Read explanations to learn more after each question</li>
          <li>• Score 100% to unlock special badges!</li>
          <li>• Points are awarded based on your score percentage</li>
          <li>• Come back each day for new quizzes and more learning opportunities!</li>
        </ul>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { HomePage } from './components/HomePage';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { LearningModules } from './components/LearningModules';
import { EcoChallenges } from './components/EcoChallenges';
import { Leaderboard } from './components/Leaderboard';
import { Rewards } from './components/Rewards';
import { StoryMission } from './components/StoryMission';
import { MiniGames } from './components/MiniGames';
import { QuizPage } from './components/QuizPage';
import { ProfilePage } from './components/ProfilePage';
import { CompletionPage } from './components/CompletionPage';
import { StudentMonitor } from './components/StudentMonitor';
import { Home, BookOpen, Target, Trophy, Users, Sparkles, Gamepad2, User, Menu, X, GraduationCap } from 'lucide-react';
import { projectId, publicAnonKey } from './utils/supabase/info';

type PageType = 'home' | 'auth' | 'dashboard' | 'learn' | 'challenges' | 'rewards' | 'leaderboard' | 'story' | 'games' | 'quiz' | 'profile' | 'completion' | 'monitor';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState({
    name: '',
    email: '',
    avatar: '🎯',
    grade: '',
    role: 'student' as 'student' | 'staff',
  });
  const [userPoints, setUserPoints] = useState(0);
  const [userLevel, setUserLevel] = useState(1);
  const [badges, setBadges] = useState([
    { id: 1, name: 'First Steps', icon: '🌱', earned: false },
    { id: 2, name: 'Water Warrior', icon: '💧', earned: false },
    { id: 3, name: 'Eco Champion', icon: '🌍', earned: false },
    { id: 4, name: 'Energy Saver', icon: '⚡', earned: false },
    { id: 5, name: 'Plastic Fighter', icon: '♻️', earned: false },
    { id: 6, name: 'Nature Lover', icon: '🦋', earned: false },
    { id: 7, name: 'Quiz Master', icon: '🧠', earned: false },
    { id: 8, name: 'Challenge Hero', icon: '🎯', earned: false },
    { id: 9, name: 'Game Champion', icon: '🎮', earned: false },
    { id: 10, name: 'Eco Legend', icon: '👑', earned: false },
  ]);
  const [completedModules, setCompletedModules] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState(0);
  const [completedGames, setCompletedGames] = useState(0);
  const [completedStories, setCompletedStories] = useState(0);
  const [perfectQuizzes, setPerfectQuizzes] = useState(0);
  const [completedModuleNames, setCompletedModuleNames] = useState<string[]>([]);
  const [xpHistory, setXpHistory] = useState<any[]>([]);
  const [streak, setStreak] = useState(0);
  const [completedMissionsToday, setCompletedMissionsToday] = useState<{[key: number]: string}>({});
  const [completedQuizzesToday, setCompletedQuizzesToday] = useState<{[key: number]: string}>({});

  // Load user data from localStorage on mount
  useEffect(() => {
    const currentUser = localStorage.getItem('ecoquest_current_user');
    if (currentUser) {
      const email = currentUser;
      const userData = localStorage.getItem(`ecoquest_user_${email}`);
      if (userData) {
        const parsed = JSON.parse(userData);
        setUser(parsed.user);
        setUserPoints(parsed.userPoints || 0);
        setUserLevel(parsed.userLevel || 1);
        setBadges(parsed.badges || badges);
        setCompletedModules(parsed.completedModules || 0);
        setCompletedChallenges(parsed.completedChallenges || 0);
        setCompletedGames(parsed.completedGames || 0);
        setCompletedStories(parsed.completedStories || 0);
        setPerfectQuizzes(parsed.perfectQuizzes || 0);
        setCompletedModuleNames(parsed.completedModuleNames || []);
        setXpHistory(parsed.xpHistory || []);
        setStreak(parsed.streak || 0);
        setIsLoggedIn(true);
        // Teachers/staff go to Student Monitor by default, students go to Dashboard
        setCurrentPage(parsed.user?.role === 'staff' ? 'monitor' : 'dashboard');
      }
    }
  }, []);

  // Save user data to localStorage AND server whenever it changes
  useEffect(() => {
    if (isLoggedIn && user.email && user.email !== 'guest@ecoquest.com') {
      const userData = {
        user,
        userPoints,
        userLevel,
        badges,
        completedModules,
        completedChallenges,
        completedGames,
        completedStories,
        perfectQuizzes,
        completedModuleNames,
        xpHistory,
        streak,
      };
      
      // Save to localStorage
      localStorage.setItem(`ecoquest_user_${user.email}`, JSON.stringify(userData));
      
      // Also sync to server
      syncToServer(userData);
    }
  }, [isLoggedIn, user, userPoints, userLevel, badges, completedModules, completedChallenges, 
      completedGames, completedStories, perfectQuizzes, completedModuleNames, xpHistory, streak]);

  // Sync data to server
  const syncToServer = async (userData: any) => {
    try {
      const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-addb5ee8`;
      
      const response = await fetch(`${serverUrl}/user`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          email: user.email,
          userData,
        }),
      });

      if (!response.ok) {
        console.error('Failed to sync data to server:', await response.text());
      } else {
        console.log('Data synced to server successfully');
      }
    } catch (error) {
      console.error('Error syncing to server:', error);
    }
  };

  useEffect(() => {
    // Calculate level based on points
    const newLevel = Math.floor(userPoints / 200) + 1;
    setUserLevel(newLevel);

    // Check for completion
    if (completedModules >= 5 && completedChallenges >= 3) {
      setCurrentPage('completion');
    }
  }, [userPoints, completedModules, completedChallenges]);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setIsLoggedIn(true);
    // Teachers/staff go to Student Monitor by default, students go to Dashboard
    setCurrentPage(userData.role === 'staff' ? 'monitor' : 'dashboard');
  };

  const handleLogout = () => {
    // Clear current user from localStorage but keep their data
    localStorage.removeItem('ecoquest_current_user');
    
    setIsLoggedIn(false);
    setCurrentPage('home');
    setUser({ name: '', email: '', avatar: '🎯', grade: '', role: 'student' });
    setUserPoints(0);
    setUserLevel(1);
    setStreak(0);
  };

  const addPoints = (points: number, reason?: string, type?: string, icon?: string) => {
    setUserPoints(prev => prev + points);
    
    // Add to XP history with detailed info
    const event = {
      id: `${Date.now()}-${Math.random()}`,
      type: type || 'xp',
      title: reason || `Earned ${points} XP`,
      description: reason || `You earned ${points} experience points`,
      points: points,
      icon: icon || '⭐',
      timestamp: new Date(),
    };
    
    setXpHistory(prev => [...prev, event]);
  };

  const earnBadge = (badgeId: number) => {
    const badge = badges.find(b => b.id === badgeId);
    if (badge && !badge.earned) {
      setBadges(prev => 
        prev.map(b => 
          b.id === badgeId ? { ...b, earned: true } : b
        )
      );
      
      // Add to history
      const event = {
        id: `${Date.now()}-${Math.random()}`,
        type: 'badge',
        title: `Earned ${badge.name} Badge!`,
        description: `Congratulations! You've unlocked the ${badge.name} badge`,
        icon: badge.icon,
        timestamp: new Date(),
      };
      
      setXpHistory(prev => [...prev, event]);
    }
  };

  const completeModule = (moduleName?: string) => {
    setCompletedModules(prev => prev + 1);
    
    // Add to history
    const event = {
      id: `${Date.now()}-${Math.random()}`,
      type: 'module',
      title: `Completed ${moduleName || 'Module'}!`,
      description: `You finished learning about ${moduleName || 'this topic'}`,
      points: 50,
      icon: '📚',
      timestamp: new Date(),
    };
    
    setXpHistory(prev => [...prev, event]);
  };

  const completeChallenge = (challengeName?: string) => {
    setCompletedChallenges(prev => prev + 1);
    
    // Add to history
    const event = {
      id: `${Date.now()}-${Math.random()}`,
      type: 'challenge',
      title: `Completed ${challengeName || 'Challenge'}!`,
      description: `You successfully finished ${challengeName || 'an eco challenge'}`,
      points: 30,
      icon: '🎯',
      timestamp: new Date(),
    };
    
    setXpHistory(prev => [...prev, event]);
  };

  const completeGame = () => {
    setCompletedGames(prev => prev + 1);
    
    // Add to history
    const event = {
      id: `${Date.now()}-${Math.random()}`,
      type: 'game',
      title: `Won a Mini Game!`,
      description: `You won a mini game`,
      points: 20,
      icon: '🎮',
      timestamp: new Date(),
    };
    
    setXpHistory(prev => [...prev, event]);
  };

  const completeStory = () => {
    setCompletedStories(prev => prev + 1);
    
    // Add to history
    const event = {
      id: `${Date.now()}-${Math.random()}`,
      type: 'story',
      title: `Completed a Story Mission!`,
      description: `You completed a story mission`,
      points: 50,
      icon: '📖',
      timestamp: new Date(),
    };
    
    setXpHistory(prev => [...prev, event]);
  };

  const perfectQuiz = () => {
    setPerfectQuizzes(prev => prev + 1);
    
    // Add to history
    const event = {
      id: `${Date.now()}-${Math.random()}`,
      type: 'quiz',
      title: `Perfect Score on a Quiz!`,
      description: `You scored 100% on a quiz`,
      points: 50,
      icon: '🧠',
      timestamp: new Date(),
    };
    
    setXpHistory(prev => [...prev, event]);
  };

  // Show home or auth page if not logged in
  if (!isLoggedIn) {
    if (currentPage === 'home') {
      return <HomePage onGetStarted={() => setCurrentPage('auth')} onLogin={() => setCurrentPage('auth')} />;
    }
    return <AuthPage onLogin={handleLogin} onBack={() => setCurrentPage('home')} />;
  }

  const renderContent = () => {
    // Redirect staff trying to access student-only pages
    if (user.role === 'staff' && ['challenges', 'games', 'story', 'leaderboard'].includes(currentPage)) {
      setCurrentPage('dashboard');
      return <Dashboard userPoints={userPoints} userLevel={userLevel} badges={badges} userName={user.name} streak={streak} />;
    }
    
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userPoints={userPoints} userLevel={userLevel} badges={badges} userName={user.name} streak={streak} />;
      case 'learn':
        return <LearningModules addPoints={addPoints} earnBadge={earnBadge} completeModule={completeModule} />;
      case 'challenges':
        return <EcoChallenges addPoints={addPoints} earnBadge={earnBadge} completeChallenge={completeChallenge} />;
      case 'rewards':
        return <Rewards badges={badges} userPoints={userPoints} userLevel={userLevel} />;
      case 'leaderboard':
        return <Leaderboard currentUserPoints={userPoints} userName={user.name} userAvatar={user.avatar} />;
      case 'story':
        return <StoryMission addPoints={addPoints} completeStory={completeStory} />;
      case 'games':
        return <MiniGames addPoints={addPoints} completeGame={completeGame} userGrade={user.grade} />;
      case 'quiz':
        return <QuizPage addPoints={addPoints} earnBadge={earnBadge} perfectQuiz={perfectQuiz} />;
      case 'profile':
        return <ProfilePage user={user} setUser={setUser} userPoints={userPoints} userLevel={userLevel} badges={badges} onLogout={handleLogout} xpHistory={xpHistory} />;
      case 'completion':
        return <CompletionPage userName={user.name} totalPoints={userPoints} />;
      case 'monitor':
        return <StudentMonitor teacherEmail={user.email} />;
      default:
        return <Dashboard userPoints={userPoints} userLevel={userLevel} badges={badges} userName={user.name} streak={streak} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-950 to-emerald-950">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-900 via-emerald-900 to-teal-900 border-b-4 border-lime-500 sticky top-0 z-50 shadow-lg shadow-green-900/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden w-10 h-10 bg-lime-500/20 hover:bg-lime-500/30 rounded-xl flex items-center justify-center text-lime-300 transition-all border-2 border-lime-500"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="w-12 h-12 bg-gradient-to-br from-lime-400 to-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-lime-500/50 border-2 border-lime-300">
                <Sparkles className="w-6 h-6 text-gray-900" />
              </div>
              <div>
                <h1 className="text-lime-300 drop-shadow-md">EcoQuest</h1>
                <p className="text-sm text-gray-400">Learn • Play • Save the Planet</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Only show points and level for students */}
              {user.role !== 'staff' && (
                <>
                  <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-4 py-2 rounded-full shadow-lg shadow-yellow-500/50 border-2 border-yellow-300">
                    <Trophy className="w-5 h-5" />
                    <span>{userPoints} pts</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-400 to-pink-400 text-gray-900 px-4 py-2 rounded-full shadow-lg shadow-purple-500/50 border-2 border-purple-300">
                    <Sparkles className="w-5 h-5" />
                    <span>Level {userLevel}</span>
                  </div>
                </>
              )}
              <button
                onClick={() => setCurrentPage('profile')}
                className="w-10 h-10 bg-lime-500/20 hover:bg-lime-500/30 rounded-full flex items-center justify-center text-2xl transition-all border-2 border-lime-500"
              >
                {user.avatar}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-[73px] left-0 h-[calc(100vh-73px)] bg-green-950/95 backdrop-blur-sm border-r-4 border-lime-500 shadow-xl z-40 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } w-64`}>
          <nav className="p-4 space-y-2">
            <NavItem
              icon={<Home className="w-5 h-5" />}
              label="Dashboard"
              active={currentPage === 'dashboard'}
              onClick={() => { setCurrentPage('dashboard'); setSidebarOpen(false); }}
            />
            {/* Only show learning modules for students */}
            {user.role !== 'staff' && (
              <NavItem
                icon={<BookOpen className="w-5 h-5" />}
                label="Learning Modules"
                active={currentPage === 'learn'}
                onClick={() => { setCurrentPage('learn'); setSidebarOpen(false); }}
              />
            )}
            {/* Only show games, challenges, and story for students */}
            {user.role !== 'staff' && (
              <>
                <NavItem
                  icon={<Gamepad2 className="w-5 h-5" />}
                  label="Mini Games"
                  active={currentPage === 'games'}
                  onClick={() => { setCurrentPage('games'); setSidebarOpen(false); }}
                />
                <NavItem
                  icon={<Target className="w-5 h-5" />}
                  label="Eco Tasks"
                  active={currentPage === 'challenges'}
                  onClick={() => { setCurrentPage('challenges'); setSidebarOpen(false); }}
                />
                <NavItem
                  icon={<Sparkles className="w-5 h-5" />}
                  label="Story Missions"
                  active={currentPage === 'story'}
                  onClick={() => { setCurrentPage('story'); setSidebarOpen(false); }}
                />
              </>
            )}
            {/* Only show rewards for students */}
            {user.role !== 'staff' && (
              <NavItem
                icon={<Trophy className="w-5 h-5" />}
                label="Rewards & Badges"
                active={currentPage === 'rewards'}
                onClick={() => { setCurrentPage('rewards'); setSidebarOpen(false); }}
              />
            )}
            {/* Only show leaderboard for students */}
            {user.role !== 'staff' && (
              <NavItem
                icon={<Users className="w-5 h-5" />}
                label="Leaderboard"
                active={currentPage === 'leaderboard'}
                onClick={() => { setCurrentPage('leaderboard'); setSidebarOpen(false); }}
              />
            )}
            <NavItem
              icon={<User className="w-5 h-5" />}
              label="My Profile"
              active={currentPage === 'profile'}
              onClick={() => { setCurrentPage('profile'); setSidebarOpen(false); }}
            />
            {/* Show Student Monitor for staff */}
            {user.role === 'staff' && (
              <NavItem
                icon={<GraduationCap className="w-5 h-5" />}
                label="Student Monitor"
                active={currentPage === 'monitor'}
                onClick={() => { setCurrentPage('monitor'); setSidebarOpen(false); }}
              />
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-6xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { 
  icon: React.ReactNode; 
  label: string; 
  active: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active 
          ? 'bg-gradient-to-r from-lime-400 to-green-500 text-gray-900 shadow-lg shadow-lime-500/50' 
          : 'text-gray-300 hover:bg-green-900/50 hover:text-lime-300'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
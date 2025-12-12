import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Search, Trophy, TrendingUp, Award, Star, Target, Gamepad2, BookOpen, ArrowLeft, ChevronRight, Activity, Calendar, Zap } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface StudentMonitorProps {
  teacherEmail: string;
}

export function StudentMonitor({ teacherEmail }: StudentMonitorProps) {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState<'points' | 'name' | 'recent'>('points');

  useEffect(() => {
    fetchAllStudents();
  }, []);

  const fetchAllStudents = async () => {
    try {
      const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-addb5ee8`;
      console.log('Fetching from URL:', `${serverUrl}/all-students`);
      
      const response = await fetch(`${serverUrl}/all-students`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      console.log('Response status:', response.status, response.statusText);

      if (response.ok) {
        const result = await response.json();
        console.log('All users fetched:', result.students);
        
        // Filter to show only students (exclude staff)
        const studentUsers = result.students?.filter((s: any) => {
          const isStudent = s.user?.role === 'student';
          console.log(`User ${s.user?.email}: role=${s.user?.role}, isStudent=${isStudent}`);
          return isStudent;
        }) || [];
        
        console.log('Filtered students:', studentUsers);
        setStudents(studentUsers);
      } else {
        const errorText = await response.text();
        console.error('Failed to fetch students. Status:', response.status, 'Error:', errorText);
        
        // Fallback: Try to load from localStorage
        console.log('Attempting to load students from localStorage as fallback...');
        loadStudentsFromLocalStorage();
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      // Fallback: Try to load from localStorage
      loadStudentsFromLocalStorage();
    } finally {
      setIsLoading(false);
    }
  };

  // Fallback method to load students from localStorage
  const loadStudentsFromLocalStorage = () => {
    try {
      const allStudents: any[] = [];
      
      // Iterate through localStorage to find all user data
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('ecoquest_user_')) {
          const userData = localStorage.getItem(key);
          if (userData) {
            const parsed = JSON.parse(userData);
            // Only include students (not staff)
            if (parsed.user?.role === 'student') {
              allStudents.push(parsed);
            }
          }
        }
      }
      
      console.log('Loaded students from localStorage:', allStudents.length);
      setStudents(allStudents);
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  };

  const filteredStudents = students
    .filter(student => {
      const name = student.user?.name?.toLowerCase() || '';
      const email = student.user?.email?.toLowerCase() || '';
      const grade = student.user?.grade?.toLowerCase() || '';
      const query = searchQuery.toLowerCase();
      return name.includes(query) || email.includes(query) || grade.includes(query);
    })
    .sort((a, b) => {
      if (sortBy === 'points') {
        return (b.userPoints || 0) - (a.userPoints || 0);
      } else if (sortBy === 'name') {
        return (a.user?.name || '').localeCompare(b.user?.name || '');
      } else {
        // Sort by recent activity - using xpHistory length as proxy
        return (b.xpHistory?.length || 0) - (a.xpHistory?.length || 0);
      }
    });

  if (selectedStudent) {
    return (
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => setSelectedStudent(null)}
          className="flex items-center gap-2 text-lime-300 hover:text-lime-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Students
        </button>

        {/* Student Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 rounded-3xl p-6 border-4 border-purple-400">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-5xl border-4 border-white/30">
              {selectedStudent.user?.avatar || '🎯'}
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-1">{selectedStudent.user?.name}</h2>
              <p className="text-white/90">{selectedStudent.user?.grade}</p>
              <p className="text-white/70 text-sm">{selectedStudent.user?.email}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl border-2 border-white/30">
              <div className="text-center">
                <div className="text-3xl text-white mb-1">{selectedStudent.userPoints || 0}</div>
                <div className="text-white/80 text-sm">Total Points</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-4 border-4 border-blue-400">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-white" />
              <span className="text-white/90 text-sm">Modules</span>
            </div>
            <div className="text-3xl text-white">{selectedStudent.completedModules || 0}</div>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-4 border-4 border-green-400">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-white" />
              <span className="text-white/90 text-sm">Challenges</span>
            </div>
            <div className="text-3xl text-white">{selectedStudent.completedChallenges || 0}</div>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-4 border-4 border-orange-400">
            <div className="flex items-center gap-2 mb-2">
              <Gamepad2 className="w-5 h-5 text-white" />
              <span className="text-white/90 text-sm">Games</span>
            </div>
            <div className="text-3xl text-white">{selectedStudent.completedGames || 0}</div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-4 border-4 border-purple-400">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-white" />
              <span className="text-white/90 text-sm">Level</span>
            </div>
            <div className="text-3xl text-white">{selectedStudent.userLevel || 1}</div>
          </div>
        </div>

        {/* Badges */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-6 border-2 border-lime-500/30">
          <h3 className="text-lime-300 mb-4 flex items-center gap-2">
            <Award className="w-6 h-6" />
            Earned Badges ({selectedStudent.badges?.filter((b: any) => b.earned).length || 0}/10)
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {selectedStudent.badges?.map((badge: any) => (
              <div
                key={badge.id}
                className={`${
                  badge.earned
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-500 border-yellow-400'
                    : 'bg-gray-700/50 border-gray-600 opacity-40'
                } rounded-2xl p-4 text-center border-4 transition-all`}
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <div className={`text-xs ${badge.earned ? 'text-white' : 'text-gray-400'}`}>
                  {badge.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-6 border-2 border-lime-500/30">
          <h3 className="text-lime-300 mb-4 flex items-center gap-2">
            <Activity className="w-6 h-6" />
            Recent Activity
          </h3>
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {selectedStudent.xpHistory && selectedStudent.xpHistory.length > 0 ? (
              [...selectedStudent.xpHistory]
                .reverse()
                .slice(0, 20)
                .map((event: any, index: number) => (
                  <motion.div
                    key={event.id || index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-gray-700/50 rounded-xl p-4 border-2 border-gray-600"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{event.icon || '⭐'}</div>
                      <div className="flex-1">
                        <h4 className="text-white">{event.title || event.description}</h4>
                        {event.description && event.title !== event.description && (
                          <p className="text-gray-400 text-sm">{event.description}</p>
                        )}
                        <p className="text-gray-500 text-xs mt-1">
                          {event.timestamp ? new Date(event.timestamp).toLocaleDateString() : 'Recent'}
                        </p>
                      </div>
                      <div className="bg-lime-500 text-gray-900 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                        <Zap className="w-4 h-4" />
                        +{event.points || 0}
                      </div>
                    </div>
                  </motion.div>
                ))
            ) : (
              <div className="text-center py-8 text-gray-400">
                <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No activity recorded yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-6 border-4 border-indigo-400">
        <h2 className="text-white mb-2 flex items-center gap-2">
          <Users className="w-8 h-8" />
          Student Monitor Dashboard
        </h2>
        <p className="text-white/90">Track and monitor student progress across EcoQuest</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 border-2 border-lime-500/30">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or grade..."
              className="w-full pl-11 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600 rounded-xl focus:border-lime-500 focus:outline-none transition-all text-gray-200 placeholder-gray-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy('points')}
              className={`px-4 py-3 rounded-xl transition-all ${
                sortBy === 'points'
                  ? 'bg-lime-500 text-gray-900'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Trophy className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSortBy('name')}
              className={`px-4 py-3 rounded-xl transition-all ${
                sortBy === 'name'
                  ? 'bg-lime-500 text-gray-900'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              A-Z
            </button>
            <button
              onClick={() => setSortBy('recent')}
              className={`px-4 py-3 rounded-xl transition-all ${
                sortBy === 'recent'
                  ? 'bg-lime-500 text-gray-900'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Calendar className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-4 border-4 border-blue-400">
          <div className="text-white/80 text-sm mb-1">Total Students</div>
          <div className="text-3xl text-white">{students.length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-4 border-4 border-green-400">
          <div className="text-white/80 text-sm mb-1">Active Today</div>
          <div className="text-3xl text-white">
            {students.filter(s => {
              const lastActivity = s.xpHistory?.[s.xpHistory.length - 1]?.timestamp;
              if (!lastActivity) return false;
              const today = new Date();
              const activityDate = new Date(lastActivity);
              return activityDate.toDateString() === today.toDateString();
            }).length}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-4 border-4 border-purple-400">
          <div className="text-white/80 text-sm mb-1">Total Points</div>
          <div className="text-3xl text-white">
            {students.reduce((sum, s) => sum + (s.userPoints || 0), 0).toLocaleString()}
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-4 border-4 border-orange-400">
          <div className="text-white/80 text-sm mb-1">Avg Level</div>
          <div className="text-3xl text-white">
            {students.length > 0 
              ? Math.round(students.reduce((sum, s) => sum + (s.userLevel || 1), 0) / students.length)
              : 0
            }
          </div>
        </div>
      </div>

      {/* Students List */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block w-12 h-12 border-4 border-lime-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 mt-4">Loading students...</p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="text-center py-12 bg-gray-800/50 rounded-3xl border-2 border-gray-700">
          <Users className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <p className="text-gray-400">
            {searchQuery ? 'No students found matching your search' : 'No students registered yet'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student, index) => (
            <motion.button
              key={student.user?.email || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedStudent(student)}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border-2 border-gray-700 hover:border-lime-500 transition-all text-left group"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-14 h-14 bg-gradient-to-br from-lime-400 to-green-500 rounded-xl flex items-center justify-center text-3xl border-2 border-lime-300">
                  {student.user?.avatar || '🎯'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white mb-1 truncate">{student.user?.name || 'Unknown'}</h3>
                  <p className="text-gray-400 text-sm">{student.user?.grade || 'No grade'}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-lime-400 transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-gray-700/50 rounded-lg p-2 text-center">
                  <div className="text-lime-400 text-xl">{student.userPoints || 0}</div>
                  <div className="text-gray-500 text-xs">Points</div>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-2 text-center">
                  <div className="text-purple-400 text-xl">Lv {student.userLevel || 1}</div>
                  <div className="text-gray-500 text-xs">Level</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1 text-blue-400">
                  <BookOpen className="w-4 h-4" />
                  <span>{student.completedModules || 0}</span>
                </div>
                <div className="flex items-center gap-1 text-green-400">
                  <Target className="w-4 h-4" />
                  <span>{student.completedChallenges || 0}</span>
                </div>
                <div className="flex items-center gap-1 text-orange-400">
                  <Gamepad2 className="w-4 h-4" />
                  <span>{student.completedGames || 0}</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Award className="w-4 h-4" />
                  <span>{student.badges?.filter((b: any) => b.earned).length || 0}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
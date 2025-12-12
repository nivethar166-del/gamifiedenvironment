import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, BookOpen, Target, Gamepad2, Award, Calendar } from 'lucide-react';

interface XPEvent {
  id: string;
  type: 'xp' | 'badge' | 'level' | 'module' | 'challenge' | 'game';
  title: string;
  description: string;
  points?: number;
  icon: string;
  timestamp: Date;
}

interface XPHistoryProps {
  events: XPEvent[];
}

export function XPHistory({ events }: XPHistoryProps) {
  // Convert timestamps to Date objects if they're strings
  const normalizedEvents = events.map(event => ({
    ...event,
    timestamp: event.timestamp instanceof Date ? event.timestamp : new Date(event.timestamp)
  }));

  // Sort events by timestamp (newest first)
  const sortedEvents = [...normalizedEvents].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const getEventColor = (type: string) => {
    switch (type) {
      case 'xp':
        return 'from-yellow-400 to-orange-400';
      case 'badge':
        return 'from-purple-400 to-pink-400';
      case 'level':
        return 'from-lime-400 to-green-500';
      case 'module':
        return 'from-blue-400 to-cyan-400';
      case 'challenge':
        return 'from-green-400 to-emerald-500';
      case 'game':
        return 'from-pink-400 to-rose-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'xp':
        return <Star className="w-5 h-5" />;
      case 'badge':
        return <Award className="w-5 h-5" />;
      case 'level':
        return <Trophy className="w-5 h-5" />;
      case 'module':
        return <BookOpen className="w-5 h-5" />;
      case 'challenge':
        return <Target className="w-5 h-5" />;
      case 'game':
        return <Gamepad2 className="w-5 h-5" />;
      default:
        return <Star className="w-5 h-5" />;
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Group events by date
  const groupedEvents = sortedEvents.reduce((acc, event) => {
    const dateKey = event.timestamp.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(event);
    return acc;
  }, {} as Record<string, XPEvent[]>);

  return (
    <div className="space-y-6">
      <div className="bg-green-900/30 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-4 border-lime-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
            <Calendar className="w-6 h-6 text-gray-900" />
          </div>
          <div>
            <h3 className="text-lime-300">XP & Achievement Timeline</h3>
            <p className="text-sm text-gray-400">Your journey so far</p>
          </div>
        </div>

        {sortedEvents.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌱</div>
            <p className="text-gray-400 mb-2">No activities yet!</p>
            <p className="text-sm text-gray-500">Start learning to see your progress here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedEvents).map(([date, dateEvents]) => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-px flex-1 bg-lime-500/30"></div>
                  <span className="text-sm text-lime-400 px-3 py-1 bg-green-900/50 rounded-full border-2 border-lime-500">
                    {date}
                  </span>
                  <div className="h-px flex-1 bg-lime-500/30"></div>
                </div>

                <div className="space-y-3">
                  {dateEvents.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="relative pl-8 pb-4 border-l-4 border-lime-500/30 last:border-l-0 last:pb-0"
                    >
                      {/* Timeline dot */}
                      <div className={`absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-gradient-to-br ${getEventColor(event.type)} border-2 border-green-950`}></div>

                      <div className="bg-green-900/50 rounded-xl p-4 border-2 border-lime-500 hover:bg-green-800/50 transition-all">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 flex-1">
                            <div className={`w-10 h-10 bg-gradient-to-br ${getEventColor(event.type)} rounded-xl flex items-center justify-center text-gray-900 flex-shrink-0`}>
                              {event.icon ? (
                                <span className="text-lg">{event.icon}</span>
                              ) : (
                                getEventIcon(event.type)
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-lime-300 mb-1">{event.title}</h4>
                              <p className="text-sm text-gray-400 mb-2">{event.description}</p>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Calendar className="w-3 h-3" />
                                <span>{formatTimestamp(event.timestamp)}</span>
                              </div>
                            </div>
                          </div>
                          {event.points !== undefined && (
                            <div className="flex items-center gap-1 bg-gradient-to-br from-yellow-400 to-orange-500 text-gray-900 px-3 py-1 rounded-full text-sm shadow-lg flex-shrink-0">
                              <Star className="w-4 h-4" />
                              <span>+{event.points}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {sortedEvents.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-green-900/30 backdrop-blur-sm rounded-xl p-4 border-4 border-lime-500 text-center">
            <div className="text-3xl mb-2">📚</div>
            <div className="text-2xl text-lime-300 mb-1">
              {sortedEvents.filter(e => e.type === 'module').length}
            </div>
            <div className="text-sm text-gray-400">Modules</div>
          </div>
          <div className="bg-green-900/30 backdrop-blur-sm rounded-xl p-4 border-4 border-lime-500 text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-2xl text-lime-300 mb-1">
              {sortedEvents.filter(e => e.type === 'challenge').length}
            </div>
            <div className="text-sm text-gray-400">Challenges</div>
          </div>
          <div className="bg-green-900/30 backdrop-blur-sm rounded-xl p-4 border-4 border-lime-500 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl text-lime-300 mb-1">
              {sortedEvents.filter(e => e.type === 'badge').length}
            </div>
            <div className="text-sm text-gray-400">Badges</div>
          </div>
          <div className="bg-green-900/30 backdrop-blur-sm rounded-xl p-4 border-4 border-lime-500 text-center">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-2xl text-lime-300 mb-1">
              {sortedEvents.filter(e => e.points).reduce((sum, e) => sum + (e.points || 0), 0)}
            </div>
            <div className="text-sm text-gray-400">Total XP</div>
          </div>
        </div>
      )}
    </div>
  );
}
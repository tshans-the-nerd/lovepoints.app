
import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
// Card and CardContent components are no longer used in the updated UI, so their import is removed.
import { Trophy, Award, Star, Heart, Flame, Zap, Target, Crown } from "lucide-react";
import { motion } from "framer-motion";

export default function Achievements() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: partnership } = useQuery({
    queryKey: ['partnership', user?.email],
    queryFn: async () => {
      if (!user) return null;
      const partnerships = await base44.entities.Partnership.filter({ status: 'active' });
      const existing = partnerships.find(p => p.user1_email === user.email || p.user2_email === user.email);
      
      if (!existing) {
        return await base44.entities.Partnership.create({
          user1_email: user.email,
          user2_email: "demo@partner.com",
          status: 'active',
          level: 1,
          level_name: 'Explorers',
          total_points: 0,
          current_streak: 0
        });
      }
      return existing;
    },
    enabled: !!user,
    initialData: null
  });

  const { data: achievements = [] } = useQuery({
    queryKey: ['achievements', partnership?.id],
    queryFn: () => partnership 
      ? base44.entities.Achievement.filter({ partnership_id: partnership.id })
      : [],
    enabled: !!partnership,
    initialData: []
  });

  const { data: lovePoints = [] } = useQuery({
    queryKey: ['all-points', partnership?.id],
    queryFn: () => partnership 
      ? base44.entities.LovePoint.filter({ partnership_id: partnership.id })
      : [],
    enabled: !!partnership,
    initialData: []
  });

  const allAchievements = [
    {
      id: 'first_point',
      title: 'First Connection',
      description: 'Send your first Love Point',
      icon: Heart,
      color: 'from-pink-400 to-rose-500',
      unlocked: lovePoints.length > 0
    },
    {
      id: 'ten_points',
      title: 'Growing Bond',
      description: 'Exchange 10 Love Points',
      icon: Star,
      color: 'from-purple-400 to-pink-500',
      unlocked: lovePoints.length >= 10
    },
    {
      id: 'streak_3',
      title: 'Consistent Love',
      description: '3-day interaction streak',
      icon: Flame,
      color: 'from-orange-400 to-red-500',
      unlocked: (partnership?.current_streak || 0) >= 3
    },
    {
      id: 'hundred_points',
      title: 'Century of Love',
      description: 'Reach 100 total Love Points',
      icon: Trophy,
      color: 'from-yellow-400 to-orange-500',
      unlocked: (partnership?.total_points || 0) >= 100
    },
    {
      id: 'level_3',
      title: 'Relationship Masters',
      description: 'Reach Level 3',
      icon: Crown,
      color: 'from-purple-500 to-indigo-500',
      unlocked: (partnership?.level || 1) >= 3
    },
    {
      id: 'balanced',
      title: 'Perfect Balance',
      description: 'Maintain equal give and take',
      icon: Target,
      color: 'from-green-400 to-emerald-500',
      unlocked: false
    },
    {
      id: 'all_categories',
      title: 'Full Spectrum Love',
      description: 'Send points in all categories',
      icon: Zap,
      color: 'from-cyan-400 to-blue-500',
      unlocked: false
    },
    {
      id: 'wishlist_first',
      title: 'Dream Achieved',
      description: 'Unlock your first wishlist item',
      icon: Award,
      color: 'from-pink-500 to-rose-600',
      unlocked: false
    }
  ];

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  const unlockedCount = allAchievements.filter(a => a.unlocked).length;

  // Utility class for the glassmorphism effect
  const glassCardClasses = "bg-white/10 backdrop-blur-xl border border-white/20";

  return (
    <div className="min-h-screen p-6 pb-32">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className={`w-20 h-20 ${glassCardClasses} rounded-3xl flex items-center justify-center mx-auto mb-4`}>
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Achievements</h1>
          <p className="text-white/80 text-lg">Celebrate your relationship milestones</p>
        </motion.div>

        <div className={`${glassCardClasses} rounded-3xl p-8 shadow-2xl mb-6 text-center`}>
          <div className="text-7xl font-bold text-white mb-3">{unlockedCount}/{allAchievements.length}</div>
          <div className="text-white/80 text-lg">Achievements Unlocked</div>
        </div>

        <div className={`${glassCardClasses} rounded-3xl p-8 text-center mb-6`}>
          <Crown className="w-16 h-16 mx-auto mb-4 text-white" />
          <div className="text-3xl font-bold text-white mb-1">Level {partnership?.level || 1}</div>
          <div className="text-white/80 text-lg">{partnership?.level_name || 'Explorers'}</div>
        </div>

        <div className="grid gap-4">
          {allAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`${glassCardClasses} rounded-3xl p-6 ${achievement.unlocked ? 'ring-2 ring-yellow-400/50 shadow-2xl' : 'opacity-70'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center ${!achievement.unlocked ? 'grayscale opacity-50' : 'shadow-xl'}`}>
                  <achievement.icon className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
                  <p className="text-sm text-white/70">{achievement.description}</p>
                </div>
                {achievement.unlocked && (
                  <div className="text-yellow-300">
                    <Star className="w-8 h-8 fill-yellow-300 drop-shadow-lg" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

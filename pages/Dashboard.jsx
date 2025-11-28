
import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { createPageUrl } from "@/utils";
import { Send, Gift, Heart, Flame, Star } from "lucide-react";
import LoveCardBalance from "../components/dashboard/LoveCardBalance";
import StatsGrid from "../components/dashboard/StatsGrid";
import QuickActions from "../components/dashboard/QuickActions";
import LevelProgress from "../components/dashboard/LevelProgress";
import Whiteboard from "../components/whiteboard/Whiteboard";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: partnership } = useQuery({
    queryKey: ['partnership', user?.email],
    queryFn: async () => {
      if (!user) return null;
      const partnerships = await base44.entities.Partnership.filter({
        status: 'active'
      });
      const existing = partnerships.find(p => 
        p.user1_email === user.email || p.user2_email === user.email
      );
      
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

  const { data: partnerUser } = useQuery({
    queryKey: ['partner-user', partnership?.id, user?.email],
    queryFn: async () => {
      if (!partnership || !user) return null;
      const partnerEmail = partnership.user1_email === user.email 
        ? partnership.user2_email 
        : partnership.user1_email;
      
      const users = await base44.entities.User.list();
      return users.find(u => u.email === partnerEmail);
    },
    enabled: !!partnership && !!user,
    initialData: null
  });

  const { data: recentPoints = [] } = useQuery({
    queryKey: ['recent-points', partnership?.id],
    queryFn: () => partnership 
      ? base44.entities.LovePoint.filter({ partnership_id: partnership.id }, '-created_date', 10)
      : [],
    enabled: !!partnership,
    initialData: []
  });

  const calculatePointsReceived = () => {
    if (!user || !recentPoints.length) return 0;
    return recentPoints
      .filter(point => point.receiver_email === user.email)
      .reduce((sum, point) => sum + point.amount, 0);
  };

  const stats = [
    {
      label: "Points Sent",
      value: recentPoints.filter(p => p.sender_email === user?.email).reduce((sum, p) => sum + p.amount, 0),
      icon: Send
    },
    {
      label: "Points Received",
      value: recentPoints.filter(p => p.receiver_email === user?.email).reduce((sum, p) => sum + p.amount, 0),
      icon: Gift
    },
    {
      label: "Current Streak",
      value: partnership?.current_streak || 0,
      icon: Flame
    },
    {
      label: "Total Together",
      value: partnership?.total_points || 0,
      icon: Heart
    }
  ];

  const quickActions = [
    { label: "Send Love", icon: Send, page: "SendPoints" },
    { label: "View Wishes", icon: Gift, page: "Wishlist" },
    { label: "Achievements", icon: Star, page: "Achievements" },
    { label: "My Profile", icon: Heart, page: "Profile" }
  ];

  const getLevelInfo = () => {
    const level = partnership?.level || 1;
    const levels = ["Explorers", "Builders", "Companions", "Masters", "Legends"];
    const levelName = partnership?.level_name || levels[0];
    const currentPoints = partnership?.total_points || 0;
    const nextLevelPoints = level * 100;
    return { level, levelName, currentPoints, nextLevelPoints };
  };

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

  const levelInfo = getLevelInfo();
  const myNickname = partnerUser?.nickname_for_partner || user.full_name.split(' ')[0];

  return (
    <div className="min-h-screen p-6 pb-32">
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            Hello {myNickname} 💕
          </h1>
          <p className="text-white/80 text-lg">Nurture your connection, one point at a time</p>
        </motion.div>

        <LoveCardBalance 
          balance={calculatePointsReceived()}
          trend={recentPoints.length > 0 ? `+${recentPoints.slice(0, 3).filter(p => p.receiver_email === user.email).reduce((sum, p) => sum + p.amount, 0)} this week` : null}
        />

        <LevelProgress {...levelInfo} />

        <StatsGrid stats={stats} />

        <QuickActions actions={quickActions} />

        <Whiteboard partnership={partnership} user={user} />
      </div>
    </div>
  );
}

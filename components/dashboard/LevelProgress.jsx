import React from "react";
import { Trophy, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function LevelProgress({ level, levelName, currentPoints, nextLevelPoints }) {
  const progress = (currentPoints / nextLevelPoints) * 100;

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 glass-effect rounded-xl flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-white/80 text-sm">Level {level}</div>
            <div className="text-white font-bold text-xl">{levelName}</div>
          </div>
        </div>
        <Zap className="w-7 h-7 text-yellow-300 fill-yellow-300 drop-shadow-lg" />
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-white text-sm">
          <span className="font-medium">{currentPoints} points</span>
          <span className="text-white/70">{nextLevelPoints} to next</span>
        </div>
        <div className="h-3 glass-effect rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-white to-yellow-300 rounded-full shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
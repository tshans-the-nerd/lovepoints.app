import React from "react";
import { motion } from "framer-motion";
import { Heart, TrendingUp, Sparkles } from "lucide-react";

export default function LoveCardBalance({ balance, trend }) {
  return (
    <div className="relative">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="glass-card rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="relative p-8">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-400/30 to-purple-400/30 rounded-full blur-3xl" />
          
          <div className="flex items-center justify-between mb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 glass-effect rounded-2xl flex items-center justify-center">
                <Heart className="w-7 h-7 text-white fill-white/30" />
              </div>
              <div>
                <div className="text-white/70 text-sm font-medium">Love Card</div>
                <div className="text-white text-xs">Points Received</div>
              </div>
            </div>
            <Sparkles className="w-6 h-6 text-white/80 animate-pulse" />
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
            className="mb-4 relative z-10"
          >
            <div className="text-6xl font-bold text-white mb-2 drop-shadow-lg">
              {balance.toLocaleString()}
            </div>
            <div className="text-white/90 text-base">Love Points Received</div>
          </motion.div>

          {trend && (
            <div className="flex items-center gap-2 text-white/90 text-sm bg-white/10 rounded-full px-4 py-2 w-fit relative z-10">
              <TrendingUp className="w-4 h-4" />
              <span>{trend}</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
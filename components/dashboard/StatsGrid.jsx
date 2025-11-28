import React from "react";
import { motion } from "framer-motion";

export default function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, type: "spring" }}
          className="glass-card rounded-2xl p-5 hover:scale-105 transition-transform duration-300"
        >
          <div className="flex flex-col gap-3">
            <div className="w-12 h-12 glass-effect rounded-xl flex items-center justify-center">
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
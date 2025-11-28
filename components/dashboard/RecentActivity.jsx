import React from "react";
import { format } from "date-fns";
import { Heart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function RecentActivity({ activities }) {
  const categoryColors = {
    communication: "from-blue-400/30 to-blue-500/40",
    gesture: "from-pink-400/30 to-pink-500/40",
    experience: "from-purple-400/30 to-purple-500/40",
    support: "from-green-400/30 to-green-500/40",
    intimacy: "from-rose-400/30 to-rose-500/40",
    other: "from-gray-400/30 to-gray-500/40"
  };

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 glass-effect rounded-xl flex items-center justify-center">
          <Heart className="w-5 h-5 text-white fill-white/30" />
        </div>
        <h3 className="text-xl font-bold text-white">Recent Love</h3>
      </div>
      
      <div className="space-y-3">
        {activities.length === 0 ? (
          <div className="text-center py-12 text-white/60">
            <Heart className="w-16 h-16 mx-auto mb-3 opacity-30" />
            <p>No activities yet</p>
          </div>
        ) : (
          activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-effect rounded-2xl p-4 hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div className={`px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${categoryColors[activity.category]} backdrop-blur-sm`}>
                  +{activity.amount}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {activity.message || "Love points sent"}
                  </div>
                  <div className="text-xs text-white/60">
                    {format(new Date(activity.created_date), "MMM d, h:mm a")}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/50" />
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
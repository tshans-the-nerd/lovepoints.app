import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function QuickActions({ actions }) {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map((action, index) => (
        <motion.button
          key={action.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: index * 0.1, type: "spring" }}
          onClick={() => navigate(createPageUrl(action.page))}
          className="glass-card h-32 flex flex-col items-center justify-center gap-3 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          <div className="w-14 h-14 glass-effect rounded-xl flex items-center justify-center">
            <action.icon className="w-7 h-7 text-white" />
          </div>
          <span className="text-white font-semibold text-sm">{action.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Heart, Home, Gift, Trophy, Send, User } from "lucide-react";

export default function Layout({ children }) {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: createPageUrl("Dashboard"), icon: Home },
    { name: "Send", path: createPageUrl("SendPoints"), icon: Send },
    { name: "Wishlist", path: createPageUrl("Wishlist"), icon: Gift },
    { name: "Achievements", path: createPageUrl("Achievements"), icon: Trophy },
    { name: "Profile", path: createPageUrl("Profile"), icon: User },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { 
            background-position: 0% 50%;
          }
          50% { 
            background-position: 100% 50%;
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.1); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { 
            opacity: 0.5;
            transform: scale(1);
          }
          50% { 
            opacity: 0.8;
            transform: scale(1.2);
          }
        }
        
        .liquid-bg {
          background: linear-gradient(-45deg, #FF6B9D, #C96DD8, #4A90E2, #FF8C42, #FFC93C);
          background-size: 400% 400%;
          animation: gradient-shift 15s ease infinite;
        }
        
        .glass-effect {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 0 8px 32px 0 rgba(255, 107, 157, 0.15);
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(30px) saturate(200%);
          -webkit-backdrop-filter: blur(30px) saturate(200%);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
        
        .liquid-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.6;
          animation: float 8s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Liquid Background */}
      <div className="fixed inset-0 liquid-bg -z-10" />
      
      {/* Floating Orbs */}
      <div className="liquid-orb w-96 h-96 bg-pink-400 top-0 -left-20 animate-pulse-glow" style={{ animationDelay: '0s' }} />
      <div className="liquid-orb w-80 h-80 bg-purple-400 top-1/4 right-0 animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="liquid-orb w-72 h-72 bg-blue-400 bottom-0 left-1/4 animate-pulse-glow" style={{ animationDelay: '4s' }} />
      <div className="liquid-orb w-96 h-96 bg-orange-400 bottom-10 right-10 animate-pulse-glow" style={{ animationDelay: '6s' }} />

      <main className="pb-20 relative z-10">
        {children}
      </main>

      {/* Glass Navigation Bar */}
      <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 px-4 w-full max-w-md">
        <div className="glass-effect rounded-3xl shadow-2xl">
          <div className="flex justify-around items-center h-20 px-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "text-white scale-110"
                      : "text-white/60 hover:text-white/90 hover:scale-105"
                  }`}
                >
                  <div className={`${isActive ? 'bg-white/20 p-2 rounded-xl' : ''}`}>
                    <item.icon
                      className={`w-6 h-6 ${
                        isActive ? "drop-shadow-lg" : ""
                      }`}
                    />
                  </div>
                  <span className="text-xs font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
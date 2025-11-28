import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { User, Heart, Link as LinkIcon, LogOut, Mail, CheckCircle, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import NicknameEditor from "../components/profile/NicknameEditor";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [partnerEmail, setPartnerEmail] = useState("");
  const [inviteError, setInviteError] = useState("");
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: partnership } = useQuery({
    queryKey: ['partnership', user?.email],
    queryFn: async () => {
      if (!user) return null;
      const partnerships = await base44.entities.Partnership.filter({ status: 'active' });
      return partnerships.find(p => p.user1_email === user.email || p.user2_email === user.email);
    },
    enabled: !!user,
    initialData: null
  });

  const createPartnershipMutation = useMutation({
    mutationFn: async (email) => {
      const users = await base44.entities.User.list();
      const partnerExists = users.some(u => u.email === email);
      
      if (!partnerExists) {
        throw new Error("Partner not found. They need to sign up first!");
      }

      const existingPartnerships = await base44.entities.Partnership.list();
      const partnershipExists = existingPartnerships.some(p => 
        (p.user1_email === user.email && p.user2_email === email) ||
        (p.user2_email === user.email && p.user1_email === email)
      );

      if (partnershipExists) {
        throw new Error("Partnership already exists with this user!");
      }

      return await base44.entities.Partnership.create({
        user1_email: user.email,
        user2_email: email,
        status: 'active',
        level: 1,
        level_name: 'Explorers',
        total_points: 0,
        current_streak: 0
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['partnership']);
      setPartnerEmail("");
      setInviteError("");
    },
    onError: (error) => {
      setInviteError(error.message);
    }
  });

  const handleConnect = () => {
    if (!partnerEmail || !user) return;
    if (partnerEmail === user.email) {
      setInviteError("You can't connect with yourself!");
      return;
    }
    createPartnershipMutation.mutate(partnerEmail);
  };

  const handleLogout = () => {
    base44.auth.logout();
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

  const partnerEmail_display = partnership 
    ? (partnership.user1_email === user.email ? partnership.user2_email : partnership.user1_email)
    : null;

  return (
    <div className="min-h-screen p-6 pb-32">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-24 h-24 glass-card rounded-3xl flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">{user.full_name}</h1>
          <p className="text-white/80 text-lg">{user.email}</p>
        </motion.div>

        <div className="glass-card rounded-3xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-white" />
            <h2 className="text-xl font-bold text-white">Partnership Status</h2>
          </div>
          
          {partnership ? (
            <div className="space-y-4">
              <div className="glass-effect rounded-2xl p-6 border-2 border-green-400/30">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-10 h-10 text-green-300" />
                  <div>
                    <div className="font-bold text-white text-lg">Connected</div>
                    <div className="text-sm text-white/70">Partnered with {partnerEmail_display}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-4 glass-effect rounded-2xl">
                    <div className="text-3xl font-bold text-white">{partnership.level}</div>
                    <div className="text-sm text-white/70 mt-1">Level</div>
                  </div>
                  <div className="text-center p-4 glass-effect rounded-2xl">
                    <div className="text-3xl font-bold text-white">{partnership.total_points || 0}</div>
                    <div className="text-sm text-white/70 mt-1">Total Points</div>
                  </div>
                </div>
              </div>

              <NicknameEditor user={user} partnerEmail={partnerEmail_display} />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="glass-effect rounded-2xl p-4 flex gap-3">
                <LinkIcon className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <p className="text-white/90 text-sm">
                  Connect with your partner to start earning Love Points together!
                </p>
              </div>

              {inviteError && (
                <div className="glass-effect rounded-2xl p-4 border-2 border-red-400/30">
                  <p className="text-white text-sm">{inviteError}</p>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-sm font-semibold text-white">Partner's Email</label>
                <Input
                  type="email"
                  value={partnerEmail}
                  onChange={(e) => setPartnerEmail(e.target.value)}
                  placeholder="partner@example.com"
                  className="glass-effect border-white/30 text-white placeholder:text-white/50 h-14 rounded-2xl"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConnect}
                  disabled={createPartnershipMutation.isPending || !partnerEmail}
                  className="w-full glass-card h-14 rounded-2xl text-white font-bold shadow-lg flex items-center justify-center gap-2"
                >
                  {createPartnershipMutation.isPending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5" />
                      Connect with Partner
                    </>
                  )}
                </motion.button>
              </div>

              <div className="glass-effect rounded-2xl p-4 border border-blue-400/30">
                <div className="flex gap-3 text-sm text-white">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold mb-1">Partner needs to sign up first</div>
                    <div className="text-xs text-white/70">Your partner must create an account before you can connect.</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="glass-card rounded-3xl p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-6">Your Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-6 glass-effect rounded-2xl">
              <div className="text-4xl font-bold text-white">{user.total_points_earned || 0}</div>
              <div className="text-sm text-white/70 mt-2">Points Earned</div>
            </div>
            <div className="text-center p-6 glass-effect rounded-2xl">
              <div className="text-4xl font-bold text-white">{user.total_points_sent || 0}</div>
              <div className="text-sm text-white/70 mt-2">Points Sent</div>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full glass-effect h-14 rounded-2xl text-white font-bold border border-red-400/30 hover:border-red-400/50 transition-all flex items-center justify-center"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </motion.button>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Send, Sparkles, PartyPopper, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ChatBox from "../components/chat/ChatBox";

export default function SendPoints() {
  const [user, setUser] = useState(null);
  const [amount, setAmount] = useState(1);
  const [category, setCategory] = useState("gesture");
  const [message, setMessage] = useState("");
  const [showCelebration, setShowCelebration] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const queryClient = useQueryClient();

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

  const sendPointsMutation = useMutation({
    mutationFn: async (data) => {
      const point = await base44.entities.LovePoint.create(data);
      
      await base44.entities.Partnership.update(partnership.id, {
        total_points: (partnership.total_points || 0) + amount,
        last_interaction_date: new Date().toISOString().split('T')[0]
      });

      return point;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['recent-points']);
      queryClient.invalidateQueries(['partnership']);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
      setAmount(1);
      setMessage("");
    }
  });

  const handleSend = () => {
    if (!partnership || !user) return;

    const partnerEmail = partnership.user1_email === user.email 
      ? partnership.user2_email 
      : partnership.user1_email;

    sendPointsMutation.mutate({
      partnership_id: partnership.id,
      sender_email: user.email,
      receiver_email: partnerEmail,
      amount: amount,
      category: category,
      message: message || undefined
    });
  };

  const categories = [
    { value: "communication", label: "💬 Communication", color: "from-blue-400 to-blue-600" },
    { value: "gesture", label: "🌟 Gesture", color: "from-pink-400 to-pink-600" },
    { value: "experience", label: "🎉 Experience", color: "from-purple-400 to-purple-600" },
    { value: "support", label: "🤝 Support", color: "from-green-400 to-green-600" },
    { value: "intimacy", label: "💕 Intimacy", color: "from-rose-400 to-rose-600" },
    { value: "other", label: "✨ Other", color: "from-gray-400 to-gray-600" }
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

  const partnerNickname = user.nickname_for_partner || (partnerUser?.full_name || "Partner");

  return (
    <div className="min-h-screen p-6 pb-32">
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 glass-card rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Send className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Send Love Points</h1>
          <p className="text-white/80 text-lg">Show appreciation to {partnerNickname}</p>
        </motion.div>

        <div className="flex gap-3 mb-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowChat(!showChat)}
            className={`flex-1 h-14 rounded-2xl font-semibold flex items-center justify-center gap-2 ${
              showChat ? 'glass-card text-white' : 'glass-effect text-white/70'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            Chat
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowChat(false)}
            className={`flex-1 h-14 rounded-2xl font-semibold flex items-center justify-center gap-2 ${
              !showChat ? 'glass-card text-white' : 'glass-effect text-white/70'
            }`}
          >
            <Heart className="w-5 h-5" />
            Send Points
          </motion.button>
        </div>

        {showChat ? (
          <ChatBox partnership={partnership} user={user} partnerNickname={partnerNickname} />
        ) : (
          <>
            <div className="glass-card rounded-3xl p-6 shadow-2xl mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-white" />
                <h2 className="text-xl font-bold text-white">Create Your Gift</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    How many Love Points?
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 3, 5, 10, 25].map((value) => (
                      <button
                        key={value}
                        onClick={() => setAmount(value)}
                        className={`h-16 rounded-2xl font-bold text-xl transition-all duration-300 ${
                          amount === value
                            ? "glass-card text-white scale-105 shadow-lg"
                            : "glass-effect text-white/70 hover:text-white hover:scale-105"
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3">
                    <Input
                      type="number"
                      min="1"
                      value={amount}
                      onChange={(e) => setAmount(parseInt(e.target.value) || 1)}
                      className="text-center text-xl font-bold glass-effect border-white/30 text-white placeholder:text-white/50 h-14 rounded-2xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    What's the occasion?
                  </label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="glass-effect border-white/30 text-white h-14 rounded-2xl text-base">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    Add a sweet message (optional)
                  </label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell them why they're amazing..."
                    className="glass-effect border-white/30 text-white placeholder:text-white/50 min-h-28 rounded-2xl"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSend}
                  disabled={sendPointsMutation.isPending}
                  className="w-full h-16 glass-card rounded-2xl text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {sendPointsMutation.isPending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Heart className="w-6 h-6 fill-white/30" />
                      Send {amount} Love Point{amount !== 1 ? 's' : ''}
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`glass-card rounded-3xl p-8 shadow-2xl bg-gradient-to-br ${categories.find(c => c.value === category)?.color}`}
            >
              <div className="text-center text-white">
                <div className="text-6xl font-bold mb-3">+{amount}</div>
                <div className="text-xl mb-6 text-white/90">Love Points</div>
                <div className="glass-effect rounded-2xl p-4 mb-3">
                  <div className="text-sm mb-1 text-white/70">Category</div>
                  <div className="font-bold text-lg">{categories.find(c => c.value === category)?.label}</div>
                </div>
                {message && (
                  <div className="glass-effect rounded-2xl p-4">
                    <div className="text-sm mb-1 text-white/70">Message</div>
                    <div className="italic text-base">&ldquo;{message}&rdquo;</div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </div>

      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              exit={{ scale: 0 }}
              className="glass-card rounded-3xl p-8 shadow-2xl text-center"
            >
              <PartyPopper className="w-16 h-16 text-white mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Love Points Sent!</h2>
              <p className="text-white/80">{partnerNickname} will love this 💖</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
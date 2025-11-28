
import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Gift, Plus, Lock, Unlock, Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";

export default function Wishlist() {
  const [user, setUser] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newItem, setNewItem] = useState({ title: "", description: "", points_required: 50, category: "date" });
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

  const { data: wishlistItems = [] } = useQuery({
    queryKey: ['wishlist', partnership?.id],
    queryFn: () => partnership 
      ? base44.entities.WishlistItem.filter({ partnership_id: partnership.id })
      : [],
    enabled: !!partnership,
    initialData: []
  });

  const createItemMutation = useMutation({
    mutationFn: (data) => base44.entities.WishlistItem.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['wishlist']);
      setIsAddingNew(false);
      setNewItem({ title: "", description: "", points_required: 50, category: "date" });
    }
  });

  const unlockItemMutation = useMutation({
    mutationFn: (item) => base44.entities.WishlistItem.update(item.id, {
      unlocked: true,
      unlocked_date: new Date().toISOString().split('T')[0]
    }),
    onSuccess: () => {
      queryClient.invalidateQueries(['wishlist']);
    }
  });

  const handleAddItem = () => {
    if (!partnership || !newItem.title) return;
    createItemMutation.mutate({
      ...newItem,
      partnership_id: partnership.id
    });
  };

  const handleUnlock = (item) => {
    if ((partnership?.total_points || 0) >= item.points_required) {
      unlockItemMutation.mutate(item);
    }
  };

  const categories = [
    { value: "date", label: "🌹 Date Night", color: "from-pink-400 to-rose-500" },
    { value: "trip", label: "✈️ Trip", color: "from-blue-400 to-cyan-500" },
    { value: "relaxation", label: "💆 Relaxation", color: "from-purple-400 to-pink-500" },
    { value: "intimate", label: "💕 Intimate", color: "from-rose-400 to-red-500" },
    { value: "creative", label: "🎨 Creative", color: "from-orange-400 to-amber-500" },
    { value: "other", label: "✨ Other", color: "from-gray-400 to-gray-600" }
  ];

  const getCategoryInfo = (category) => categories.find(c => c.value === category) || categories[0];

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

  const totalPoints = partnership?.total_points || 0;

  return (
    <div className="min-h-screen p-6 pb-32">
      <style jsx global>{`
        .glass-card {
          background-color: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
        .glass-effect {
          background-color: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .dialog-content-glass {
          background-color: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
        .dialog-input-glass {
          background-color: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
        }
        .dialog-input-glass::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }
        .dialog-select-glass {
          background-color: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
        }
      `}</style>
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 glass-card rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Gift className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">Shared Wishlist</h1>
          <p className="text-white/80 text-lg">Unlock amazing experiences together</p>
        </motion.div>

        <div className="glass-card rounded-3xl p-8 shadow-2xl mb-6 text-center">
          <div className="text-sm text-white/70 mb-2">Available Points</div>
          <div className="text-6xl font-bold text-white mb-3">{totalPoints}</div>
          <div className="flex items-center justify-center gap-2 text-white/80">
            <Heart className="w-5 h-5 fill-white/30" />
            <span>Keep earning to unlock more!</span>
          </div>
        </div>

        <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mb-6 glass-card h-16 rounded-2xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-6 h-6" />
              Add New Wish
            </motion.button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md dialog-content-glass text-white border-none">
            <DialogHeader>
              <DialogTitle className="text-white">Add to Wishlist</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-white/80">Wish Title</label>
                <Input
                  value={newItem.title}
                  onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                  placeholder="e.g., Weekend Getaway"
                  className="mt-1 dialog-input-glass"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80">Description</label>
                <Textarea
                  value={newItem.description}
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  placeholder="What makes this special?"
                  className="mt-1 dialog-input-glass"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80">Points Required</label>
                <Input
                  type="number"
                  min="1"
                  value={newItem.points_required}
                  onChange={(e) => setNewItem({...newItem, points_required: parseInt(e.target.value) || 50})}
                  className="mt-1 dialog-input-glass"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80">Category</label>
                <Select value={newItem.category} onValueChange={(value) => setNewItem({...newItem, category: value})}>
                  <SelectTrigger className="mt-1 dialog-select-glass">
                    <SelectValue className="text-white" />
                  </SelectTrigger>
                  <SelectContent className="dialog-content-glass border-none">
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value} className="text-white">{cat.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleAddItem}
                disabled={createItemMutation.isPending || !newItem.title}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold h-12 rounded-xl"
              >
                Add to Wishlist
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <div className="space-y-4">
          <AnimatePresence>
            {wishlistItems.map((item, index) => {
              const categoryInfo = getCategoryInfo(item.category);
              const canUnlock = totalPoints >= item.points_required;
              const progress = Math.min((totalPoints / item.points_required) * 100, 100);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`glass-card rounded-3xl overflow-hidden shadow-xl ${item.unlocked ? 'ring-2 ring-green-400/50' : ''}`}
                >
                  <div className={`h-2 bg-gradient-to-r ${categoryInfo.color}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-sm text-white/70 mb-4">{item.description}</p>
                        <div className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r ${categoryInfo.color} text-white backdrop-blur-sm`}>
                          {categoryInfo.label}
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        {item.unlocked ? (
                          <div className="flex flex-col items-center gap-2">
                            <Unlock className="w-10 h-10 text-green-300" />
                            <span className="text-xs text-green-300 font-bold">Unlocked!</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2">
                            <Lock className="w-10 h-10 text-white/60" />
                            <span className="text-xs text-white/70 font-bold">{item.points_required} pts</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {!item.unlocked && (
                      <>
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-2 text-white font-medium">
                            <span>Progress</span>
                            <span>{totalPoints} / {item.points_required}</span>
                          </div>
                          <div className="h-3 glass-effect rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 1 }}
                              className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"
                            />
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: canUnlock ? 1.02 : 1 }}
                          whileTap={{ scale: canUnlock ? 0.98 : 1 }}
                          onClick={() => handleUnlock(item)}
                          disabled={!canUnlock || unlockItemMutation.isPending}
                          className={`w-full h-14 rounded-2xl font-bold transition-all duration-300 ${
                            canUnlock 
                              ? 'glass-card text-white shadow-lg' 
                              : 'glass-effect text-white/50 cursor-not-allowed'
                          }`}
                        >
                          {canUnlock ? (
                            <>
                              <Sparkles className="w-5 h-5 mr-2 inline" />
                              Unlock Now
                            </>
                          ) : (
                            `${item.points_required - totalPoints} more points needed`
                          )}
                        </motion.button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {wishlistItems.length === 0 && (
            <div className="glass-card rounded-3xl p-16 text-center">
              <Gift className="w-20 h-20 text-white/30 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No wishes yet</h3>
              <p className="text-white/70">Add your first wish to start dreaming together!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

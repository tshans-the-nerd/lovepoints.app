import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Edit2, Check, X } from "lucide-react";
import { motion } from "framer-motion";

export default function NicknameEditor({ user, partnerEmail }) {
  const [isEditing, setIsEditing] = useState(false);
  const [nickname, setNickname] = useState(user.nickname_for_partner || "");
  const queryClient = useQueryClient();

  const updateNicknameMutation = useMutation({
    mutationFn: (newNickname) => base44.auth.updateMe({ nickname_for_partner: newNickname }),
    onSuccess: () => {
      queryClient.invalidateQueries(['current-user']);
      setIsEditing(false);
    }
  });

  const handleSave = () => {
    updateNicknameMutation.mutate(nickname);
  };

  return (
    <div className="glass-effect rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="text-xs text-white/70 mb-1">Your nickname for partner</div>
          {isEditing ? (
            <Input
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Enter a sweet nickname..."
              className="glass-effect border-white/30 text-white placeholder:text-white/50 h-10"
              autoFocus
            />
          ) : (
            <div className="text-white font-semibold">
              {user.nickname_for_partner || partnerEmail}
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSave}
                disabled={updateNicknameMutation.isPending}
                className="w-9 h-9 glass-card rounded-lg flex items-center justify-center text-white"
              >
                <Check className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setIsEditing(false);
                  setNickname(user.nickname_for_partner || "");
                }}
                className="w-9 h-9 glass-effect rounded-lg flex items-center justify-center text-white/70"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </>
          ) : (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsEditing(true)}
              className="w-9 h-9 glass-effect rounded-lg flex items-center justify-center text-white/70 hover:text-white"
            >
              <Edit2 className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
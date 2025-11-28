import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Send, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

export default function ChatBox({ partnership, user, partnerNickname }) {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: messages = [] } = useQuery({
    queryKey: ['chat-messages', partnership?.id],
    queryFn: () => partnership 
      ? base44.entities.ChatMessage.filter({ partnership_id: partnership.id }, '-created_date', 50)
      : [],
    enabled: !!partnership,
    refetchInterval: 3000,
    initialData: []
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data) => base44.entities.ChatMessage.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['chat-messages']);
      setMessage("");
    }
  });

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim() || !partnership) return;

    sendMessageMutation.mutate({
      partnership_id: partnership.id,
      sender_email: user.email,
      message: message.trim()
    });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="glass-card rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[500px]">
      <div className="p-4 border-b border-white/10">
        <h3 className="text-lg font-bold text-white">Chat with {partnerNickname}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {messages.slice().reverse().map((msg, index) => {
            const isMe = msg.sender_email === user.email;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.02 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] ${isMe ? 'bg-white/20' : 'bg-white/10'} rounded-2xl p-3`}>
                  <p className="text-white text-sm">{msg.message}</p>
                  <p className="text-white/50 text-xs mt-1">
                    {format(new Date(msg.created_date), 'h:mm a')}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-white/10">
        <div className="flex gap-2">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a sweet message..."
            className="glass-effect border-white/30 text-white placeholder:text-white/50 h-12"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!message.trim() || sendMessageMutation.isPending}
            className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-white disabled:opacity-50"
          >
            {sendMessageMutation.isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </motion.button>
        </div>
      </form>
    </div>
  );
}
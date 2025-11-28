import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Image as ImageIcon, Video, Music, Link as LinkIcon, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Whiteboard({ partnership, user }) {
  const [isAdding, setIsAdding] = useState(false);
  const [mediaType, setMediaType] = useState("url");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [uploading, setUploading] = useState(false);
  const queryClient = useQueryClient();

  const { data: media = [] } = useQuery({
    queryKey: ['shared-media', partnership?.id],
    queryFn: () => partnership 
      ? base44.entities.SharedMedia.filter({ partnership_id: partnership.id }, '-created_date', 50)
      : [],
    enabled: !!partnership,
    initialData: []
  });

  const addMediaMutation = useMutation({
    mutationFn: (data) => base44.entities.SharedMedia.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['shared-media']);
      setIsAdding(false);
      setUrl("");
      setTitle("");
    }
  });

  const deleteMediaMutation = useMutation({
    mutationFn: (id) => base44.entities.SharedMedia.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['shared-media']);
    }
  });

  const handleFileUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      
      addMediaMutation.mutate({
        partnership_id: partnership.id,
        uploaded_by: user.email,
        type: type,
        url: file_url,
        title: title || file.name
      });
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleAddUrl = () => {
    if (!url.trim()) return;
    
    addMediaMutation.mutate({
      partnership_id: partnership.id,
      uploaded_by: user.email,
      type: "url",
      url: url.trim(),
      title: title || url.trim()
    });
  };

  const renderMedia = (item) => {
    switch (item.type) {
      case "image":
        return (
          <img 
            src={item.url} 
            alt={item.title} 
            className="w-full h-full object-cover"
          />
        );
      case "video":
        return (
          <video 
            src={item.url} 
            controls 
            className="w-full h-full object-cover"
          />
        );
      case "audio":
        return (
          <div className="flex items-center justify-center h-full bg-white/5">
            <audio src={item.url} controls className="w-full px-4" />
          </div>
        );
      case "url":
        return (
          <a 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center h-full p-4 hover:bg-white/10 transition-colors"
          >
            <LinkIcon className="w-8 h-8 text-white mb-2" />
            <p className="text-white text-sm text-center break-all">{item.title}</p>
          </a>
        );
      default:
        return null;
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 glass-effect rounded-xl flex items-center justify-center">
            <ImageIcon className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">Us</h3>
        </div>
        
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 glass-card rounded-xl flex items-center justify-center text-white"
            >
              <Plus className="w-5 h-5" />
            </motion.button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-gradient-to-br from-pink-600 to-purple-700 border-white/20 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">Add to Whiteboard</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-2">
                <button
                  onClick={() => setMediaType("image")}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 ${mediaType === 'image' ? 'glass-card' : 'glass-effect'}`}
                >
                  <ImageIcon className="w-6 h-6" />
                  <span className="text-xs">Photo</span>
                </button>
                <button
                  onClick={() => setMediaType("video")}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 ${mediaType === 'video' ? 'glass-card' : 'glass-effect'}`}
                >
                  <Video className="w-6 h-6" />
                  <span className="text-xs">Video</span>
                </button>
                <button
                  onClick={() => setMediaType("audio")}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 ${mediaType === 'audio' ? 'glass-card' : 'glass-effect'}`}
                >
                  <Music className="w-6 h-6" />
                  <span className="text-xs">Audio</span>
                </button>
                <button
                  onClick={() => setMediaType("url")}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 ${mediaType === 'url' ? 'glass-card' : 'glass-effect'}`}
                >
                  <LinkIcon className="w-6 h-6" />
                  <span className="text-xs">Link</span>
                </button>
              </div>

              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a title (optional)"
                className="glass-effect border-white/30 text-white placeholder:text-white/50"
              />

              {mediaType === "url" ? (
                <>
                  <Input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste URL here..."
                    className="glass-effect border-white/30 text-white placeholder:text-white/50"
                  />
                  <Button
                    onClick={handleAddUrl}
                    disabled={!url.trim() || addMediaMutation.isPending}
                    className="w-full glass-card text-white"
                  >
                    {addMediaMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : null}
                    Add Link
                  </Button>
                </>
              ) : (
                <>
                  <input
                    type="file"
                    accept={
                      mediaType === "image" ? "image/*" :
                      mediaType === "video" ? "video/*" :
                      "audio/*"
                    }
                    onChange={(e) => handleFileUpload(e, mediaType)}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="w-full h-12 glass-card rounded-xl flex items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform"
                  >
                    {uploading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      `Choose ${mediaType}`
                    )}
                  </label>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <AnimatePresence>
          {media.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              className="relative glass-effect rounded-2xl overflow-hidden aspect-square group"
            >
              {renderMedia(item)}
              <motion.button
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                onClick={() => deleteMediaMutation.mutate(item.id)}
                className="absolute top-2 right-2 w-8 h-8 bg-red-500/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {media.length === 0 && (
          <div className="col-span-2 glass-effect rounded-2xl p-12 text-center">
            <ImageIcon className="w-16 h-16 text-white/30 mx-auto mb-3" />
            <p className="text-white/70">No memories yet</p>
            <p className="text-white/50 text-sm">Start adding your special moments together</p>
          </div>
        )}
      </div>
    </div>
  );
}
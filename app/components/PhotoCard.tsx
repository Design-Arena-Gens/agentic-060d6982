"use client";

import { useState, useRef, useCallback } from "react";
import { Heart, Trash2, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useMockData } from "./MockProvider";

interface PhotoCardProps {
  photo: any;
  userId: string;
  showDelete?: boolean;
}

export default function PhotoCard({ photo, userId, showDelete }: PhotoCardProps) {
  const [isLiked, setIsLiked] = useState(photo.likedBy?.includes(userId) || false);
  const [likeCount, setLikeCount] = useState(photo.likes);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const lastTapRef = useRef(0);

  const { toggleLike, deletePhoto: deleteMockPhoto } = useMockData();

  const handleLike = useCallback(async () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikeCount((prev: number) => (newLikedState ? prev + 1 : prev - 1));
    await toggleLike(photo._id, userId);
  }, [isLiked, photo._id, userId, toggleLike]);

  const handleDoubleTap = useCallback(() => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      if (!isLiked) {
        handleLike();
        setShowHeartAnimation(true);
        setTimeout(() => setShowHeartAnimation(false), 800);
      }
    }
    lastTapRef.current = now;
  }, [isLiked, handleLike]);

  const handleDelete = async () => {
    setIsDeleting(true);
    await deleteMockPhoto(photo._id);
  };

  return (
    <AnimatePresence>
      {!isDeleting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, height: 0 }}
          transition={{ duration: 0.3 }}
          className="photo-card"
        >
          {/* User Info */}
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <UserIcon size={18} className="text-muted" />
            </div>
            <span className="font-semibold text-sm">{photo.username}</span>
          </div>

          {/* Image */}
          <div className="relative bg-gray-100 aspect-square" onTouchStart={handleDoubleTap}>
            {photo.imageUrl && (
              <Image
                src={photo.imageUrl}
                alt="Shared photo"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 600px"
                priority={false}
              />
            )}

            {/* Double-tap heart animation */}
            <AnimatePresence>
              {showHeartAnimation && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <Heart
                    size={80}
                    className="text-white drop-shadow-lg"
                    fill="white"
                    strokeWidth={0}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="px-4 py-3 space-y-2">
            <div className="flex items-center justify-between">
              <button
                onClick={handleLike}
                className="flex items-center gap-2 transition-transform active:scale-90"
                aria-label={isLiked ? "Unlike photo" : "Like photo"}
              >
                <Heart
                  size={28}
                  className={`transition-colors ${
                    isLiked ? "text-red-500 fill-red-500 heart-animation" : "text-foreground"
                  }`}
                  strokeWidth={2}
                />
              </button>

              {showDelete && (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-red-500 transition-transform active:scale-90"
                  aria-label="Delete photo"
                >
                  <Trash2 size={22} />
                </button>
              )}
            </div>

            <div className="text-sm font-semibold">
              {likeCount} {likeCount === 1 ? "like" : "likes"}
            </div>
          </div>

          {/* Delete Confirmation */}
          {showDeleteConfirm && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 rounded-lg">
              <div className="bg-card rounded-2xl p-6 mx-4 max-w-sm w-full">
                <h3 className="text-lg font-semibold mb-2">Delete Photo?</h3>
                <p className="text-muted text-sm mb-6">
                  This photo will be permanently deleted. This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 px-4 py-3 rounded-lg border border-border font-medium transition-colors active:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    className="flex-1 px-4 py-3 rounded-lg bg-red-500 text-white font-medium transition-colors active:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { ReactNode, createContext, useContext, useState, useCallback } from "react";

interface Photo {
  _id: string;
  userId: string;
  username: string;
  imageUrl: string;
  likes: number;
  likedBy: string[];
  createdAt: number;
}

interface MockContextType {
  photos: Photo[];
  addPhoto: (photo: Omit<Photo, "_id" | "createdAt">) => Promise<void>;
  toggleLike: (photoId: string, userId: string) => Promise<void>;
  deletePhoto: (photoId: string) => Promise<void>;
  getUserPhotos: (userId: string) => Photo[];
}

const MockContext = createContext<MockContextType | null>(null);

export function MockProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState<Photo[]>([
    {
      _id: "demo1",
      userId: "demo_user",
      username: "DemoUser",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      likes: 42,
      likedBy: [],
      createdAt: Date.now() - 3600000,
    },
    {
      _id: "demo2",
      userId: "demo_user_2",
      username: "PhotoPro",
      imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
      likes: 28,
      likedBy: [],
      createdAt: Date.now() - 7200000,
    },
    {
      _id: "demo3",
      userId: "demo_user_3",
      username: "NatureLover",
      imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
      likes: 156,
      likedBy: [],
      createdAt: Date.now() - 10800000,
    },
  ]);

  const addPhoto = useCallback(async (photo: Omit<Photo, "_id" | "createdAt">) => {
    const newPhoto: Photo = {
      ...photo,
      _id: `photo_${Date.now()}_${Math.random()}`,
      createdAt: Date.now(),
    };
    setPhotos((prev) => [newPhoto, ...prev]);
  }, []);

  const toggleLike = useCallback(async (photoId: string, userId: string) => {
    setPhotos((prev) =>
      prev.map((photo) => {
        if (photo._id === photoId) {
          const hasLiked = photo.likedBy.includes(userId);
          return {
            ...photo,
            likes: hasLiked ? photo.likes - 1 : photo.likes + 1,
            likedBy: hasLiked
              ? photo.likedBy.filter((id) => id !== userId)
              : [...photo.likedBy, userId],
          };
        }
        return photo;
      })
    );
  }, []);

  const deletePhoto = useCallback(async (photoId: string) => {
    setPhotos((prev) => prev.filter((photo) => photo._id !== photoId));
  }, []);

  const getUserPhotos = useCallback(
    (userId: string) => {
      return photos.filter((photo) => photo.userId === userId);
    },
    [photos]
  );

  return (
    <MockContext.Provider value={{ photos, addPhoto, toggleLike, deletePhoto, getUserPhotos }}>
      {children}
    </MockContext.Provider>
  );
}

export function useMockData() {
  const context = useContext(MockContext);
  if (!context) throw new Error("useMockData must be used within MockProvider");
  return context;
}

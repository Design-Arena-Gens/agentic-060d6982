"use client";

import PhotoCard from "./PhotoCard";
import { useMockData } from "./MockProvider";

export default function MyPhotosTab({ userId }: { userId: string }) {
  const { getUserPhotos } = useMockData();
  const photos = getUserPhotos(userId);

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
        <p className="text-muted text-lg mb-2">No photos yet</p>
        <p className="text-muted text-sm">Upload your first photo to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 p-4 pb-8">
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} userId={userId} showDelete />
      ))}
    </div>
  );
}

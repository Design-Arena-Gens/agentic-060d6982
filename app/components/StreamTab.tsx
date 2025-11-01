"use client";

import PhotoCard from "./PhotoCard";
import { useMockData } from "./MockProvider";

export default function StreamTab({ userId }: { userId: string }) {
  const { photos } = useMockData();

  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
        <p className="text-muted text-lg mb-2">No photos yet</p>
        <p className="text-muted text-sm">Be the first to share a photo!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 p-4 pb-8">
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} userId={userId} />
      ))}
    </div>
  );
}

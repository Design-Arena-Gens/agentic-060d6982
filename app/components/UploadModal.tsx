"use client";

import { useState, useRef, DragEvent } from "react";
import { X, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMockData } from "./MockProvider";

interface UploadModalProps {
  userId: string;
  onClose: () => void;
}

export default function UploadModal({ userId, onClose }: UploadModalProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { addPhoto } = useMockData();

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file");
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !previewUrl) return;

    setIsUploading(true);
    setUploadProgress(30);

    await new Promise((resolve) => setTimeout(resolve, 500));
    setUploadProgress(70);

    const username = localStorage.getItem("username") || "Anonymous";
    await addPhoto({
      userId,
      username,
      imageUrl: previewUrl,
      likes: 0,
      likedBy: [],
    });

    setUploadProgress(100);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="bg-card w-full sm:max-w-lg sm:rounded-t-3xl rounded-t-3xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h2 className="text-xl font-semibold">Upload Photo</h2>
            <button
              onClick={onClose}
              disabled={isUploading}
              className="text-muted hover:text-foreground transition-colors disabled:opacity-50"
              aria-label="Close upload modal"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            {!selectedFile ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`upload-zone ${isDragging ? "active" : ""}`}
              >
                <div className="flex flex-col items-center gap-4">
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
                      isDragging ? "bg-blue-500 text-white" : "bg-gray-100 text-muted"
                    }`}
                  >
                    {isDragging ? <Upload size={32} /> : <ImageIcon size={32} />}
                  </div>

                  <div className="text-center">
                    <p className="text-lg font-medium mb-1">
                      {isDragging ? "Drop your image here" : "Drag and drop your image"}
                    </p>
                    <p className="text-muted text-sm">or</p>
                  </div>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 bg-blue-500 text-white font-medium rounded-lg transition-colors hover:bg-blue-600 active:bg-blue-700"
                    aria-label="Choose file from device"
                  >
                    Choose from device
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />

                  <p className="text-muted text-xs mt-2">
                    Supports: JPG, PNG, GIF, WebP (max 10MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Preview */}
                <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Upload Progress */}
                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Uploading...</span>
                      <span className="font-medium">{uploadProgress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>
                )}

                {/* Actions */}
                {!isUploading && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setSelectedFile(null);
                        setPreviewUrl(null);
                      }}
                      className="flex-1 px-4 py-3 rounded-lg border border-border font-medium transition-colors active:bg-gray-100"
                    >
                      Change
                    </button>
                    <button
                      onClick={handleUpload}
                      className="flex-1 px-4 py-3 rounded-lg bg-blue-500 text-white font-medium transition-colors active:bg-blue-600 flex items-center justify-center gap-2"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload size={20} />
                          Upload
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

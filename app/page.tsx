"use client";

import { useState, useEffect } from "react";
import { Home, User, Plus } from "lucide-react";
import StreamTab from "./components/StreamTab";
import MyPhotosTab from "./components/MyPhotosTab";
import UploadModal from "./components/UploadModal";

export default function App() {
  const [activeTab, setActiveTab] = useState<"stream" | "my-photos">("stream");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [userId, setUserId] = useState<string>("");

  useEffect(() => {
    let storedUserId = localStorage.getItem("userId");
    if (!storedUserId) {
      storedUserId = `user_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem("userId", storedUserId);
      localStorage.setItem("username", `User${Math.floor(Math.random() * 9999)}`);
    }
    setUserId(storedUserId);
  }, []);

  if (!userId) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-muted">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-center sticky top-0 z-10">
        <h1 className="text-xl font-semibold">PhotoShare</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto overscroll-contain">
        {activeTab === "stream" && <StreamTab userId={userId} />}
        {activeTab === "my-photos" && <MyPhotosTab userId={userId} />}
      </main>

      {/* Bottom Navigation */}
      <nav
        className="bg-card border-t border-border grid grid-cols-3 sticky bottom-0"
        role="navigation"
        aria-label="Main navigation"
      >
        <button
          onClick={() => setActiveTab("stream")}
          className={`nav-item ${activeTab === "stream" ? "active" : ""}`}
          aria-label="Stream tab"
          aria-current={activeTab === "stream" ? "page" : undefined}
        >
          <Home size={24} strokeWidth={activeTab === "stream" ? 2.5 : 2} />
          <span className="text-xs">Stream</span>
        </button>

        <button
          onClick={() => setShowUploadModal(true)}
          className="nav-item"
          aria-label="Upload photo"
        >
          <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg">
            <Plus size={28} strokeWidth={2.5} />
          </div>
        </button>

        <button
          onClick={() => setActiveTab("my-photos")}
          className={`nav-item ${activeTab === "my-photos" ? "active" : ""}`}
          aria-label="My photos tab"
          aria-current={activeTab === "my-photos" ? "page" : undefined}
        >
          <User size={24} strokeWidth={activeTab === "my-photos" ? 2.5 : 2} />
          <span className="text-xs">My Photos</span>
        </button>
      </nav>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadModal
          userId={userId}
          onClose={() => setShowUploadModal(false)}
        />
      )}
    </div>
  );
}

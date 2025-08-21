// src/pages/Leaderboards.tsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import PreviewBanner from "../components/PreviewBanner";

const Leaderboards: React.FC = () => {
  const { user } = useAuth();
  const isPreview = !user;

  return (
    <div className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white flex flex-col">
      <Navbar />
      <main className="min-h-screen flex-grow px-4 md:px-8 max-w-4xl mx-auto w-full py-8">
        {isPreview && (
          <PreviewBanner message="Preview mode: you can browse the leaderboard, but posting scores requires login." />
        )}
        <h1 className="text-3xl font-bold mb-6">🏆 Leaderboards</h1>
        {/* TODO: render your leaderboard table/cards here */}
        <div className="rounded-xl bg-white/10 p-6">Leaderboard content…</div>
      </main>
      <Footer />
    </div>
  );
};

export default Leaderboards;

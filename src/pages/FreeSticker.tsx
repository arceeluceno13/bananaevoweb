// src/pages/FreeSticker.tsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import PreviewBanner from "../components/PreviewBanner";

const FreeSticker: React.FC = () => {
  const { user } = useAuth();
  const isPreview = !user;

  return (
    <div className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white flex flex-col">
      <Navbar />
      <main className="min-h-screen flex-grow px-4 md:px-8 max-w-5xl mx-auto w-full py-8">
        {isPreview && (
          <PreviewBanner message="Preview mode: browse stickers. Claim or download requires login." />
        )}

        <h1 className="text-3xl font-bold mb-6">🎟️ Free Stickers</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
          <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
           <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
           <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
           <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
           <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
           <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
           <div className="rounded-xl bg-white/10 p-6 inline-flex items-center gap-4">
            <div className="font-semibold">Banana Peel 😄</div>
          </div>
          
        </div>
      </main >
      <Footer />
    </div >
  );
};

export default FreeSticker;

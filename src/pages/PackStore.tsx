// src/pages/PackStore.tsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import PreviewBanner from "../components/PreviewBanner";

const PackStore: React.FC = () => {
  const { user } = useAuth();
  const isPreview = !user;

  return (
    <div className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white flex flex-col">
      <Navbar />
      <main className="min-h-screen flex-grow px-4 md:px-8 max-w-5xl mx-auto w-full py-8">
        {isPreview && (
          <PreviewBanner message="Preview mode: view packs and prices. Purchase requires login." />
        )}

        <h1 className="text-3xl font-bold mb-6">🧩 Pack Store</h1>

        {/* Example card */}
        <div className="rounded-xl bg-white/10 p-6">
          <h3 className="text-xl font-bold">Starter Pack</h3>
          <p className="opacity-90">Includes 5 random items</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PackStore;

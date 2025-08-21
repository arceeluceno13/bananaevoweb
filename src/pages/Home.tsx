// src/pages/Home.tsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";


const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white flex flex-col">
      {/* Show Navbar only if authenticated */}
      <Navbar />

      <main className="min-h-screen flex-grow grid place-items-center px-4">
        {user ? (
          // Dashboard view (authenticated)
          <header className="text-center">
            <h1 className="max-h-screen font-extrabold leading-tight flex flex-wrap justify-center items-center gap-3 text-5xl md:text-6xl">
              BANANA <span className="text-yellow-400">EVOLUTION</span> 🍌
            </h1>
          </header>
        ) : (
          // Landing view (unauthenticated)
          <div className="text-center max-w-xl">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
              Welcome to <span className="text-yellow-400">Banana Evolution</span> 🍌
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Click bananas, collect skins, and climb the leaderboard. Start your journey now!
            </p>

            </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Home;

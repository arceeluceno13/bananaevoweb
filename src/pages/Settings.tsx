// src/pages/Settings.tsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";

const Settings: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white flex flex-col">
      <Navbar />

      <main className="min-h-screen flex-grow px-4 md:px-8 max-w-3xl mx-auto w-full py-8 max-h-[calc(100vh-200px)] overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6">⚙️ Settings</h1>

        {/* Empty placeholder — add your UI here */}
        <div className="rounded-xl bg-purple-800/60 p-6 shadow">
          <p className="text-gray-200">
            This page is intentionally empty. Add your settings controls here.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Settings;

// src/pages/Profile.tsx
import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-b from-purple-900 to-indigo-900 text-white flex flex-col min-h-screen">
      <Navbar />

      <main className="min-h-screen flex-grow px-4 md:px-8 max-w-4xl mx-auto w-full py-8">
        <h1 className="text-3xl font-bold mb-6">👤 Profile</h1>

        <div className="rounded-xl bg-white/10 p-6 flex flex-col items-center gap-4 shadow-lg">
          {/* Dummy Profile Picture */}
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-yellow-400 shadow-md">
            <img
              src={`https://api.dicebear.com/9.x/identicon/svg?seed=${
                user?.uid
              }`}
              alt="Dummy Profile"
              className="w-full h-full object-cover"
            />
          </div>

       
            <div className="text-center">
              <p className="text-lg font-semibold">{user?.displayName}</p>
              <p className="text-lg font-semibold">{user?.email}</p>
              <p className="text-sm text-gray-300 mt-1">
                UID: {user?.uid}
              </p>
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;

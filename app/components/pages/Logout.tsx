"use client";

import React from "react";
import { LogOut, AlertTriangle } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

interface LogoutProps {
  onNavigate: (page: string) => void;
}

const Logout: React.FC<LogoutProps> = ({ onNavigate }) => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("✅ User logged out successfully");
      router.push("/login"); // Redirect to login page
    } catch (error) {
      console.error("❌ Error logging out:", error);
    }
  };

  const handleCancel = () => {
    // Navigate back to home instead of using router.back()
    onNavigate("home");
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-gray-50">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 max-w-md w-full shadow-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-4 rounded-full">
            <AlertTriangle size={48} className="text-red-600" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Confirm Logout
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Are you sure you want to log out of your account?
        </p>

        <div className="space-y-3">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white font-semibold py-3 rounded-xl hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
          >
            <LogOut size={20} />
            Yes, Logout
          </button>
          <button
            onClick={handleCancel}
            className="w-full bg-gray-100 text-gray-900 font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> You will need to log in again to access your account.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Logout;
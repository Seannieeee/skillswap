"use client";

import React from "react";
import { LogOut, AlertTriangle } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";

interface LogoutProps {
  onNavigate: (page: string) => void;
}

const Logout: React.FC<LogoutProps> = ({ onNavigate }) => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("✅ User logged out successfully");
      router.push("/login");
    } catch (error) {
      console.error("❌ Error logging out:", error);
    }
  };

  const handleCancel = () => {
    onNavigate("home");
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] bg-gray-50">
      <Card className="p-8 max-w-md w-full shadow-lg">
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
          <Button
            variant="danger"
            className="w-full"
            icon={<LogOut size={20} />}
            onClick={handleLogout}
          >
            Yes, Logout
          </Button>
          <Button
            variant="ghost"
            className="w-full"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> You will need to log in again to access your account.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Logout;
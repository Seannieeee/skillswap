"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

import Layout from "./components/Layout";
import Dashboard from "./components/pages/Dashboard";
import SkillCatalog from "./components/pages/SkillCatalog";
import MySwaps from "./components/pages/MySwaps";
import Notifications from "./components/pages/Notifications";
import TransactionLogs from "./components/pages/TransactionLogs";
import Logout from "./components/pages/Logout";
import Messages from "./components/pages/Messages";
import Profile from "./components/pages/Profile";

export default function Home() {
  const [activePage, setActivePage] = useState("home");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        // User is not logged in, redirect to login
        setLoading(false);
        router.push("/login");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <Dashboard />;
      case "catalog":
        return <SkillCatalog />;
      case "swaps":
        return <MySwaps />;
      case "notifications":
        return <Notifications />;
      case "logs":
        return <TransactionLogs />;
      case "messages":
        return <Messages />;
      case "profile":
        return <Profile />;
      case "logout":
        return <Logout onNavigate={setActivePage} />;
      default:
        return <Dashboard />;
    }
  };

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  // If no user after loading, don't render anything (redirect is happening)
  if (!user) {
    return null;
  }

  // Only render the app if user is authenticated
  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}
    </Layout>
  );
}
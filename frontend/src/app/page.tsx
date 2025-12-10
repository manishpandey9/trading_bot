"use client";

import { useState, useEffect } from "react";
import Dashboard from "@/components/Dashboard";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">
                Trading Bot
              </h1>
              <p className="text-gray-300">
                Automated trading with real-time market data
              </p>
            </div>
            
            {showLogin ? (
              <LoginForm 
                onSuccess={() => setIsAuthenticated(true)}
                onSwitchToRegister={() => setShowLogin(false)}
              />
            ) : (
              <RegisterForm 
                onSuccess={() => setIsAuthenticated(true)}
                onSwitchToLogin={() => setShowLogin(true)}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard onLogout={handleLogout} />;
}

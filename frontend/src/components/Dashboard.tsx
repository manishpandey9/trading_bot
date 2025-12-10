"use client";

import { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  DollarSign,
  Activity,
  Target,
  Users
} from "lucide-react";
import PortfolioOverview from "./dashboard/PortfolioOverview";
import TradingInterface from "./dashboard/TradingInterface";
import Strategies from "./dashboard/Strategies";
import MarketData from "./dashboard/MarketData";
import MarketOverview from "./dashboard/MarketOverview";
import Recommendations from "./dashboard/Recommendations";

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("portfolio");
  const [isDemo] = useState(true);  // For demo mode indication

  const navigation = [
    { name: "Portfolio", icon: DollarSign, id: "portfolio" },
    { name: "Trading", icon: Activity, id: "trading" },
    { name: "Strategies", icon: Target, id: "strategies" },
    { name: "Market Data", icon: TrendingUp, id: "market" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  const renderContent = () => {
    switch (activeTab) {
      case "portfolio":
        return <PortfolioOverview />;
      case "trading":
        return <TradingInterface />;
      case "strategies":
        return <Strategies />;
      case "market":
        return <MarketData />;
      default:
        return <PortfolioOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Trading Dashboard
              </h1>
              {isDemo && (
                <span className="ml-4 inline-flex items-center 
                px-3 py-0.5 rounded-full text-sm font-medium 
                bg-yellow-100 text-yellow-800">
                  Demo Mode
                </span>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-gray-300 
              rounded-md text-sm font-medium text-gray-700 
              hover:bg-gray-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Market Overview */}
          <section>
            <h2 className="text-xl font-semibold mb-4">
              Market Overview
            </h2>
            <MarketOverview />
          </section>

          {/* Demo Mode Warning */}
          {isDemo && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 
            p-4">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    This is a demo interface. In production, 
                    orders would be placed through 
                    Zerodha/Upstox APIs. Enable backend 
                    functions in workspace settings to 
                    connect real trading APIs.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Trading Recommendations */}
          <section>
            <Recommendations />
          </section>
        </div>
      </main>
    </div>
  );
} 
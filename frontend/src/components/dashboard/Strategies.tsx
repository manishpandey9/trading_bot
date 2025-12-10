"use client";

import { useState } from "react";
import { Plus, Play, Pause, Edit, Trash2, Target } from "lucide-react";

interface Strategy {
  id: string;
  name: string;
  description: string;
  type: string;
  symbols: string[];
  isActive: boolean;
  performance: number;
  totalTrades: number;
}

export default function Strategies() {
  const [strategies] = useState<Strategy[]>([
    {
      id: "1",
      name: "Moving Average Crossover",
      description: "Buy when short MA crosses above long MA, sell when it crosses below",
      type: "Moving Average",
      symbols: ["AAPL", "TSLA", "GOOGL"],
      isActive: true,
      performance: 12.5,
      totalTrades: 45,
    },
    {
      id: "2",
      name: "RSI Strategy",
      description: "Buy when RSI < 30, sell when RSI > 70",
      type: "RSI",
      symbols: ["MSFT", "AMZN"],
      isActive: false,
      performance: -2.3,
      totalTrades: 23,
    },
    {
      id: "3",
      name: "Bollinger Bands",
      description: "Buy when price touches lower band, sell when it touches upper band",
      type: "Bollinger Bands",
      symbols: ["NVDA", "META"],
      isActive: true,
      performance: 8.7,
      totalTrades: 67,
    },
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);

  const toggleStrategy = (id: string) => {
    // TODO: Implement strategy toggle
    console.log("Toggling strategy:", id);
  };

  const deleteStrategy = (id: string) => {
    // TODO: Implement strategy deletion
    console.log("Deleting strategy:", id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Trading Strategies</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Strategy
        </button>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strategies.map((strategy) => (
          <div key={strategy.id} className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{strategy.name}</h3>
                <p className="text-sm text-gray-400 mt-1">{strategy.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleStrategy(strategy.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    strategy.isActive
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-gray-600 hover:bg-gray-700 text-gray-300"
                  }`}
                >
                  {strategy.isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteStrategy(strategy.id)}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Type:</span>
                <span className="text-sm text-white">{strategy.type}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Symbols:</span>
                <div className="flex flex-wrap gap-1">
                  {strategy.symbols.map((symbol) => (
                    <span
                      key={symbol}
                      className="px-2 py-1 bg-gray-700 text-xs text-gray-300 rounded"
                    >
                      {symbol}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Performance:</span>
                <span className={`text-sm font-medium ${
                  strategy.performance >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {strategy.performance >= 0 ? '+' : ''}{strategy.performance}%
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Total Trades:</span>
                <span className="text-sm text-white">{strategy.totalTrades}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Status:</span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  strategy.isActive
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}>
                  {strategy.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Strategy Form (Modal-like) */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-white mb-4">Create New Strategy</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Strategy Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter strategy name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={3}
                  placeholder="Describe your strategy"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Strategy Type
                </label>
                <select className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="moving_average">Moving Average</option>
                  <option value="rsi">RSI</option>
                  <option value="macd">MACD</option>
                  <option value="bollinger_bands">Bollinger Bands</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Symbols (comma-separated)
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="AAPL, TSLA, GOOGL"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Create Strategy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
} 
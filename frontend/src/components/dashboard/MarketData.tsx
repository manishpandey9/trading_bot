"use client";

import { useState, useEffect } from "react";
import { Search, TrendingUp, TrendingDown, DollarSign, RefreshCw } from "lucide-react";
import { marketAPI } from "@/services/api";

interface MarketQuote {
  tradingsymbol: string;
  last_price: number;
  change: number;
  change_percent: number;
  volume: number;
  exchange: string;
  instrument_token: number;
}

interface MarketOverview {
  name: string;
  value: number;
  change: number;
  changePercent: number;
  trend: "up" | "down";
}

export default function MarketData() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSymbol, setSelectedSymbol] = useState("RELIANCE");
  const [marketQuotes, setMarketQuotes] = useState<MarketQuote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Popular Indian stocks for demo
  const popularStocks = [
    "RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", 
    "HINDUNILVR", "ITC", "SBIN", "BHARTIARTL", "KOTAKBANK"
  ];

  // Market overview data (mock for now)
  const [marketOverview] = useState<MarketOverview[]>([
    {
      name: "NIFTY 50",
      value: 22567.89,
      change: 123.45,
      changePercent: 0.55,
      trend: "up"
    },
    {
      name: "SENSEX",
      value: 74234.56,
      change: 456.78,
      changePercent: 0.62,
      trend: "up"
    },
    {
      name: "BANK NIFTY",
      value: 48567.12,
      change: -234.56,
      changePercent: -0.48,
      trend: "down"
    },
    {
      name: "NIFTY IT",
      value: 34567.89,
      change: 567.89,
      changePercent: 1.67,
      trend: "up"
    }
  ]);

  // Fetch market quotes on component mount
  useEffect(() => {
    fetchMarketQuotes();
  }, []);

  const fetchMarketQuotes = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get quotes for popular stocks
      const quotes = await marketAPI.getQuote(popularStocks);
      
      // Transform the response to match our interface
      const transformedQuotes: MarketQuote[] = Object.entries(quotes.data || {}).map(([key, value]: [string, any]) => ({
        tradingsymbol: key,
        last_price: value.last_price || 0,
        change: value.change || 0,
        change_percent: value.change_percent || 0,
        volume: value.volume || 0,
        exchange: value.exchange || "NSE",
        instrument_token: value.instrument_token || 0
      }));

      setMarketQuotes(transformedQuotes);
    } catch (err: any) {
      console.error("Error fetching market quotes:", err);
      setError(err.message || "Failed to fetch market quotes");
    } finally {
      setLoading(false);
    }
  };

  const filteredQuotes = marketQuotes.filter(quote =>
    quote.tradingsymbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`;
    } else if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`;
    }
    return volume.toString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Market Data</h1>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-400">
            Real-time market quotes
          </div>
          <button
            onClick={fetchMarketQuotes}
            disabled={loading}
            className="text-purple-400 hover:text-purple-300 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-4">
          <span className="text-red-300">{error}</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search symbols..."
          className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {marketOverview.map((market) => (
          <div key={market.name} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{market.name}</p>
                <p className="text-2xl font-bold text-white">
                  {formatCurrency(market.value)}
                </p>
                <p className={`text-sm ${market.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                  {formatPercentage(market.changePercent)} ({formatCurrency(market.change)})
                </p>
              </div>
              {market.trend === "up" ? (
                <TrendingUp className="w-8 h-8 text-green-500" />
              ) : (
                <TrendingDown className="w-8 h-8 text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Market Quotes Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <div className="px-6 py-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-white">Market Quotes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Change
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Change %
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Exchange
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                    Loading market quotes...
                  </td>
                </tr>
              ) : filteredQuotes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                    No quotes found
                  </td>
                </tr>
              ) : (
                filteredQuotes.map((quote) => (
                  <tr 
                    key={quote.tradingsymbol} 
                    className="hover:bg-gray-700 cursor-pointer"
                    onClick={() => setSelectedSymbol(quote.tradingsymbol)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">
                        {quote.tradingsymbol}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-white">
                        {formatCurrency(quote.last_price)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        quote.change >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {formatCurrency(quote.change)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        quote.change_percent >= 0 ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {formatPercentage(quote.change_percent)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {formatVolume(quote.volume)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {quote.exchange}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Symbol Details */}
      {selectedSymbol && (
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            {selectedSymbol} - Detailed View
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Current Price</p>
              <p className="text-xl font-bold text-white">
                {formatCurrency(marketQuotes.find(q => q.tradingsymbol === selectedSymbol)?.last_price || 0)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Daily Change</p>
              <p className={`text-xl font-bold ${
                (marketQuotes.find(q => q.tradingsymbol === selectedSymbol)?.change || 0) >= 0 
                  ? 'text-green-500' 
                  : 'text-red-500'
              }`}>
                {formatCurrency(marketQuotes.find(q => q.tradingsymbol === selectedSymbol)?.change || 0)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">Volume</p>
              <p className="text-xl font-bold text-white">
                {formatVolume(marketQuotes.find(q => q.tradingsymbol === selectedSymbol)?.volume || 0)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 
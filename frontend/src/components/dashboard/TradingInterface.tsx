"use client";

import { useState, useEffect } from "react";
import { ArrowUp, ArrowDown, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { tradingAPI } from "@/services/api";

interface Trade {
  id: string;
  tradingsymbol: string;
  transaction_type: string;
  quantity: number;
  price: number;
  status: string;
  timestamp: string;
  order_type: string;
  product: string;
  exchange: string;
}

interface OrderForm {
  tradingsymbol: string;
  transaction_type: "BUY" | "SELL";
  quantity: string;
  order_type: "MARKET" | "LIMIT" | "SL" | "SL-M";
  product: "CNC" | "MIS" | "NRML";
  exchange: "NSE" | "BSE";
  price: string;
  trigger_price: string;
  validity: "DAY" | "IOC" | "TTL";
}

export default function TradingInterface() {
  const [orderForm, setOrderForm] = useState<OrderForm>({
    tradingsymbol: "",
    transaction_type: "BUY",
    quantity: "",
    order_type: "MARKET",
    product: "CNC",
    exchange: "NSE",
    price: "",
    trigger_price: "",
    validity: "DAY",
  });

  const [recentTrades, setRecentTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Fetch recent trades on component mount
  useEffect(() => {
    fetchTrades();
  }, []);

  const fetchTrades = async () => {
    try {
      setLoading(true);
      const trades = await tradingAPI.getTrades();
      setRecentTrades(trades.data || []);
    } catch (err) {
      console.error("Error fetching trades:", err);
      setError("Failed to fetch recent trades");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const orderData = {
        tradingsymbol: orderForm.tradingsymbol,
        transaction_type: orderForm.transaction_type,
        quantity: parseInt(orderForm.quantity),
        product: orderForm.product,
        order_type: orderForm.order_type,
        exchange: orderForm.exchange,
        ...(orderForm.price && { price: parseFloat(orderForm.price) }),
        ...(orderForm.trigger_price && { trigger_price: parseFloat(orderForm.trigger_price) }),
        validity: orderForm.validity,
      };

      const result = await tradingAPI.placeOrder(orderData);
      
      setSuccess(`Order placed successfully! Order ID: ${result.data?.order_id}`);
      
      // Reset form
      setOrderForm({
        tradingsymbol: "",
        transaction_type: "BUY",
        quantity: "",
        order_type: "MARKET",
        product: "CNC",
        exchange: "NSE",
        price: "",
        trigger_price: "",
        validity: "DAY",
      });

      // Refresh trades
      await fetchTrades();
    } catch (err: any) {
      console.error("Error placing order:", err);
      setError(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case "complete":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "open":
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "cancelled":
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Trading Interface</h1>
        <div className="text-sm text-gray-400">
          Zerodha Kite Connect
        </div>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-red-300">{error}</span>
        </div>
      )}

      {success && (
        <div className="bg-green-900/20 border border-green-500 rounded-lg p-4 flex items-center space-x-2">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-green-300">{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Form */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Place Order</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Trading Symbol
              </label>
              <input
                type="text"
                value={orderForm.tradingsymbol}
                onChange={(e) => setOrderForm({ ...orderForm, tradingsymbol: e.target.value.toUpperCase() })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., RELIANCE"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Side
              </label>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setOrderForm({ ...orderForm, transaction_type: "BUY" })}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    orderForm.transaction_type === "BUY"
                      ? "bg-green-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  <ArrowUp className="w-4 h-4 inline mr-2" />
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setOrderForm({ ...orderForm, transaction_type: "SELL" })}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    orderForm.transaction_type === "SELL"
                      ? "bg-red-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  <ArrowDown className="w-4 h-4 inline mr-2" />
                  Sell
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Quantity
              </label>
              <input
                type="number"
                value={orderForm.quantity}
                onChange={(e) => setOrderForm({ ...orderForm, quantity: e.target.value })}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Number of shares"
                required
                min="1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Order Type
                </label>
                <select
                  value={orderForm.order_type}
                  onChange={(e) => setOrderForm({ ...orderForm, order_type: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="MARKET">Market</option>
                  <option value="LIMIT">Limit</option>
                  <option value="SL">Stop Loss</option>
                  <option value="SL-M">Stop Loss Market</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Product
                </label>
                <select
                  value={orderForm.product}
                  onChange={(e) => setOrderForm({ ...orderForm, product: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="CNC">CNC</option>
                  <option value="MIS">MIS</option>
                  <option value="NRML">NRML</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Exchange
                </label>
                <select
                  value={orderForm.exchange}
                  onChange={(e) => setOrderForm({ ...orderForm, exchange: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="NSE">NSE</option>
                  <option value="BSE">BSE</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Validity
                </label>
                <select
                  value={orderForm.validity}
                  onChange={(e) => setOrderForm({ ...orderForm, validity: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="DAY">Day</option>
                  <option value="IOC">IOC</option>
                  <option value="TTL">TTL</option>
                </select>
              </div>
            </div>

            {orderForm.order_type !== "MARKET" && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Price
                </label>
                <input
                  type="number"
                  value={orderForm.price}
                  onChange={(e) => setOrderForm({ ...orderForm, price: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Price per share"
                  step="0.01"
                  min="0"
                />
              </div>
            )}

            {(orderForm.order_type === "SL" || orderForm.order_type === "SL-M") && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Trigger Price
                </label>
                <input
                  type="number"
                  value={orderForm.trigger_price}
                  onChange={(e) => setOrderForm({ ...orderForm, trigger_price: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Trigger price"
                  step="0.01"
                  min="0"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors ${
                loading
                  ? "bg-gray-600 cursor-not-allowed"
                  : orderForm.transaction_type === "BUY"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {loading ? "Placing Order..." : `${orderForm.transaction_type} ${orderForm.tradingsymbol || "Stock"}`}
            </button>
          </form>
        </div>

        {/* Recent Trades */}
        <div className="bg-gray-800 rounded-lg border border-gray-700">
          <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Recent Trades</h2>
            <button
              onClick={fetchTrades}
              disabled={loading}
              className="text-sm text-purple-400 hover:text-purple-300 disabled:opacity-50"
            >
              Refresh
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Side
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Qty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                      Loading trades...
                    </td>
                  </tr>
                ) : recentTrades.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                      No trades found
                    </td>
                  </tr>
                ) : (
                  recentTrades.map((trade) => (
                    <tr key={trade.id} className="hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white">
                          {trade.tradingsymbol}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${
                          trade.transaction_type === "BUY" ? "text-green-500" : "text-red-500"
                        }`}>
                          {trade.transaction_type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {trade.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        ₹{trade.price?.toFixed(2) || "N/A"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(trade.status)}
                          <span className="text-sm text-gray-300 capitalize">
                            {trade.status?.toLowerCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {formatTimestamp(trade.timestamp)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
} 
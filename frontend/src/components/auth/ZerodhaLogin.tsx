"use client";

import { useState, useEffect } from "react";
import { ExternalLink, AlertCircle, CheckCircle } from "lucide-react";
import { authAPI } from "@/services/api";

interface ZerodhaLoginProps {
  onLoginSuccess: (accessToken: string) => void;
}

export default function ZerodhaLogin({ onLoginSuccess }: ZerodhaLoginProps) {
  const [loginUrl, setLoginUrl] = useState<string>("");
  const [requestToken, setRequestToken] = useState<string>("");
  const [apiSecret, setApiSecret] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Get login URL on component mount
  useEffect(() => {
    getLoginUrl();
  }, []);

  const getLoginUrl = async () => {
    try {
      setLoading(true);
      const response = await authAPI.getLoginUrl();
      setLoginUrl(response.login_url);
    } catch (err: any) {
      console.error("Error getting login URL:", err);
      setError("Failed to get login URL");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestToken || !apiSecret) {
      setError("Please enter both request token and API secret");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      const response = await authAPI.generateSession(requestToken, apiSecret);
      
      if (response.data?.access_token) {
        setSuccess("Login successful! Access token generated.");
        onLoginSuccess(response.data.access_token);
        
        // Clear form
        setRequestToken("");
        setApiSecret("");
      } else {
        setError("Failed to generate access token");
      }
    } catch (err: any) {
      console.error("Error generating session:", err);
      setError(err.message || "Failed to generate session");
    } finally {
      setLoading(false);
    }
  };

  const openLoginWindow = () => {
    if (loginUrl) {
      window.open(loginUrl, '_blank', 'width=800,height=600');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-gray-800 rounded-lg border border-gray-700 p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Connect to Zerodha</h2>
        <p className="text-gray-400">
          Link your Zerodha account to start trading
        </p>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 mb-4 flex items-center space-x-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-red-300">{error}</span>
        </div>
      )}

      {success && (
        <div className="bg-green-900/20 border border-green-500 rounded-lg p-4 mb-4 flex items-center space-x-2">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span className="text-green-300">{success}</span>
        </div>
      )}

      {/* Step 1: Get Login URL */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">Step 1: Get Login URL</h3>
        <button
          onClick={openLoginWindow}
          disabled={loading || !loginUrl}
          className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Zerodha Login</span>
        </button>
        {loginUrl && (
          <p className="text-xs text-gray-400 mt-2">
            Login URL: {loginUrl.substring(0, 50)}...
          </p>
        )}
      </div>

      {/* Step 2: Enter Request Token */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">Step 2: Enter Request Token</h3>
        <p className="text-sm text-gray-400 mb-4">
          After logging in to Zerodha, you'll be redirected with a request token. 
          Copy it from the URL and paste it below.
        </p>
        
        <form onSubmit={handleGenerateSession} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Request Token
            </label>
            <input
              type="text"
              value={requestToken}
              onChange={(e) => setRequestToken(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter request token from URL"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              API Secret
            </label>
            <input
              type="password"
              value={apiSecret}
              onChange={(e) => setApiSecret(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your API secret"
              required
            />
            <p className="text-xs text-gray-400 mt-1">
              This is your Zerodha API secret key
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || !requestToken || !apiSecret}
            className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            {loading ? "Generating Session..." : "Generate Access Token"}
          </button>
        </form>
      </div>

      {/* Instructions */}
      <div className="bg-gray-700 rounded-lg p-4">
        <h4 className="text-sm font-medium text-white mb-2">How to get your request token:</h4>
        <ol className="text-xs text-gray-300 space-y-1 list-decimal list-inside">
          <li>Click "Open Zerodha Login" above</li>
          <li>Log in to your Zerodha account</li>
          <li>You'll be redirected to a URL containing the request token</li>
          <li>Copy the request token from the URL</li>
          <li>Paste it in the form above along with your API secret</li>
        </ol>
      </div>
    </div>
  );
} 
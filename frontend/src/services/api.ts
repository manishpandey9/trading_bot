const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API request function
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  return response.json();
};

// Authentication APIs
export const authAPI = {
  getLoginUrl: () => apiRequest('/trading/login-url'),
  generateSession: (requestToken: string, apiSecret: string) =>
    apiRequest('/trading/session', {
      method: 'POST',
      body: JSON.stringify({ request_token: requestToken, api_secret: apiSecret }),
    }),
};

// Trading APIs
export const tradingAPI = {
  getProfile: () => apiRequest('/trading/profile'),
  getMargins: (segment?: string) => 
    apiRequest(`/trading/margins${segment ? `?segment=${segment}` : ''}`),
  
  placeOrder: (orderData: {
    tradingsymbol: string;
    transaction_type: string;
    quantity: number;
    product?: string;
    order_type?: string;
    exchange?: string;
    price?: number;
    trigger_price?: number;
    disclosed_quantity?: number;
    validity?: string;
    tag?: string;
  }) => apiRequest('/trading/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),

  modifyOrder: (orderId: string, orderData: {
    tradingsymbol: string;
    transaction_type: string;
    quantity: number;
    product: string;
    order_type: string;
    exchange: string;
    price?: number;
    trigger_price?: number;
    disclosed_quantity?: number;
    validity?: string;
  }) => apiRequest(`/trading/orders/${orderId}`, {
    method: 'PUT',
    body: JSON.stringify(orderData),
  }),

  cancelOrder: (orderId: string, variety?: string) =>
    apiRequest(`/trading/orders/${orderId}${variety ? `?variety=${variety}` : ''}`, {
      method: 'DELETE',
    }),

  getOrders: () => apiRequest('/trading/orders'),
  getOrderHistory: (orderId: string) => apiRequest(`/trading/orders/${orderId}`),
  getTrades: () => apiRequest('/trading/trades'),
  getOrderTrades: (orderId: string) => apiRequest(`/trading/orders/${orderId}/trades`),
};

// Portfolio APIs
export const portfolioAPI = {
  getHoldings: () => apiRequest('/portfolio/holdings'),
  getPositions: () => apiRequest('/portfolio/positions'),
  getMFHoldings: () => apiRequest('/portfolio/mutual-funds/holdings'),
  getSummary: () => apiRequest('/portfolio/summary'),
};

// Market Data APIs
export const marketAPI = {
  getOverview: () => apiRequest('/market/overview'),
  getQuote: (instruments: string[]) => 
    apiRequest(`/market/quote?${instruments.map(i => `instruments=${i}`).join('&')}`),
  
  getHistoricalData: (params: {
    instruments: string[];
    interval: string;
    from_date: string;
    to_date: string;
    continuous?: boolean;
  }) => {
    const searchParams = new URLSearchParams();
    params.instruments.forEach(i => searchParams.append('instruments', i));
    searchParams.append('interval', params.interval);
    searchParams.append('from_date', params.from_date);
    searchParams.append('to_date', params.to_date);
    if (params.continuous !== undefined) {
      searchParams.append('continuous', params.continuous.toString());
    }
    return apiRequest(`/market/historical?${searchParams.toString()}`);
  },

  getInstruments: (exchange?: string) =>
    apiRequest(`/market/instruments${exchange ? `?exchange=${exchange}` : ''}`),
  
  getInstrumentsByExchange: (exchange: string) =>
    apiRequest(`/market/instruments/${exchange}`),
  
  getMutualFunds: () => apiRequest('/market/mutual-funds'),
};

// Mutual Fund APIs
export const mutualFundAPI = {
  getMFList: () => apiRequest('/trading/mutual-funds'),
  placeMFOrder: (orderData: {
    tradingsymbol: string;
    transaction_type: string;
    amount: number;
    tag?: string;
  }) => apiRequest('/trading/mutual-funds/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
  
  getMFOrders: () => apiRequest('/trading/mutual-funds/orders'),
  cancelMFOrder: (orderId: string) =>
    apiRequest(`/trading/mutual-funds/orders/${orderId}`, {
      method: 'DELETE',
    }),
};

// Position conversion API
export const positionAPI = {
  convertPosition: (params: {
    tradingsymbol: string;
    transaction_type: string;
    position_type: string;
    quantity: number;
    old_product: string;
    new_product: string;
    exchange: string;
  }) => apiRequest('/trading/positions/convert', {
    method: 'PUT',
    body: JSON.stringify(params),
  }),
}; 
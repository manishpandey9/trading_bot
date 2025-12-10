# Zerodha Kite Connect Integration Setup

This guide will help you set up the Zerodha Kite Connect API integration for the trading bot.

## Prerequisites

1. **Zerodha Account**: You need a Zerodha trading account
2. **Kite Connect API Access**: Request API access from Zerodha
3. **Python Environment**: Python 3.8+ with virtual environment

## Setup Steps

### 1. Get Kite Connect API Credentials

1. Log in to your Zerodha account
2. Go to [Kite Connect Developer Console](https://developers.kite.trade/)
3. Create a new application
4. Note down your:
   - API Key
   - API Secret
   - Redirect URL (set to `http://localhost:3000/auth/callback` for development)

### 2. Configure Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
# Zerodha Kite Connect API
KITE_API_KEY=your-kite-api-key
KITE_API_SECRET=your-kite-api-secret
KITE_REDIRECT_URL=http://localhost:3000/auth/callback
```

### 3. Install Dependencies

```bash
# Activate virtual environment
source trading_env/bin/activate

# Install dependencies
pip install -r backend/requirements.txt
```

### 4. Test the Integration

Run the test script to verify the setup:

```bash
python3 test_kite_connect.py
```

## API Endpoints

The following endpoints are now available:

### Authentication
- `GET /trading/login-url` - Get Zerodha login URL
- `POST /trading/session` - Generate session with request token

### User Profile
- `GET /trading/profile` - Get user profile
- `GET /trading/margins` - Get user margins

### Orders
- `POST /trading/orders` - Place new order
- `PUT /trading/orders/{order_id}` - Modify order
- `DELETE /trading/orders/{order_id}` - Cancel order
- `GET /trading/orders` - Get order history
- `GET /trading/orders/{order_id}` - Get specific order
- `GET /trading/trades` - Get trade history

### Portfolio
- `GET /portfolio/holdings` - Get holdings
- `GET /portfolio/positions` - Get positions
- `GET /portfolio/summary` - Get portfolio summary

### Market Data
- `GET /market/quote` - Get real-time quotes
- `GET /market/historical` - Get historical data
- `GET /market/instruments` - Get instruments list

### Mutual Funds
- `GET /trading/mutual-funds` - Get mutual funds list
- `GET /portfolio/mutual-funds/holdings` - Get MF holdings
- `POST /trading/mutual-funds/orders` - Place MF order

## Usage Examples

### 1. Get Login URL
```bash
curl http://localhost:8000/trading/login-url
```

### 2. Place an Order
```bash
curl -X POST http://localhost:8000/trading/orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tradingsymbol": "RELIANCE",
    "transaction_type": "BUY",
    "quantity": 1,
    "product": "CNC",
    "order_type": "MARKET",
    "exchange": "NSE"
  }'
```

### 3. Get Portfolio Holdings
```bash
curl http://localhost:8000/portfolio/holdings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 4. Get Market Quotes
```bash
curl "http://localhost:8000/market/quote?instruments=RELIANCE&instruments=TCS" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Authentication Flow

1. **Get Login URL**: Call `/trading/login-url` to get the Zerodha login URL
2. **User Login**: User logs in to Zerodha and gets redirected with a request token
3. **Generate Session**: Call `/trading/session` with the request token to get access token
4. **Store Token**: Store the access token in the user's profile
5. **Use APIs**: Use the access token for authenticated API calls

## Error Handling

The service includes comprehensive error handling for:
- Invalid API credentials
- Network connectivity issues
- Rate limiting
- Invalid order parameters
- Authentication failures

## Security Considerations

1. **Never expose API secrets** in client-side code
2. **Store access tokens securely** in the database
3. **Implement token refresh** for expired tokens
4. **Use HTTPS** in production
5. **Validate all inputs** before sending to Zerodha

## Testing

Run the test script to verify your setup:

```bash
python3 test_kite_connect.py
```

## Troubleshooting

### Common Issues

1. **API Key Not Found**: Ensure `KITE_API_KEY` is set in your `.env` file
2. **Authentication Failed**: Check your API credentials
3. **Network Errors**: Verify internet connectivity and Zerodha API status
4. **Invalid Parameters**: Check order parameters against Zerodha documentation

### Support

- [Zerodha Kite Connect Documentation](https://kite.trade/docs/connect/v3/)
- [Zerodha API Status](https://status.kite.trade/)
- [Kite Connect Support](https://support.zerodha.com/category/trading-and-markets/kite-connect)

## Next Steps

1. Set up your Zerodha API credentials
2. Test the authentication flow
3. Implement the frontend integration
4. Add real-time data streaming
5. Implement trading strategies 
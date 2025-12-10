import httpx
import json
from typing import Dict, List, Any, Optional
from ..core.config import settings


class KiteConnectService:
    """Service to interact with Zerodha Kite Connect API"""
    
    def __init__(self, access_token: Optional[str] = None):
        self.api_key = settings.kite_api_key
        self.api_secret = settings.kite_api_secret
        self.base_url = settings.kite_base_url
        self.access_token = access_token
        self.client = httpx.AsyncClient()
        
    def _get_headers(self) -> Dict[str, str]:
        """Get headers for API requests"""
        headers = {
            "X-Kite-Version": "3",
            "Content-Type": "application/x-www-form-urlencoded"
        }
        if self.access_token:
            headers["Authorization"] = f"token {self.api_key}:{self.access_token}"
        return headers
    
    async def get_login_url(self) -> str:
        """Get login URL for user authentication"""
        return f"https://kite.trade/connect/login?api_key={self.api_key}"
    
    async def generate_session(
        self, 
        request_token: str, 
        api_secret: str
    ) -> Dict[str, Any]:
        """Generate session using request token"""
        url = f"{self.base_url}/session/token"
        data = {
            "api_key": self.api_key,
            "request_token": request_token,
            "checksum": api_secret
        }
        
        response = await self.client.post(url, data=data, headers=self._get_headers())
        return response.json()
    
    async def invalidate_session(self) -> Dict[str, Any]:
        """Invalidate current session"""
        url = f"{self.base_url}/session/token"
        response = await self.client.delete(url, headers=self._get_headers())
        return response.json()
    
    # User APIs
    async def get_profile(self) -> Dict[str, Any]:
        """Get user profile"""
        url = f"{self.base_url}/user/profile"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def get_margins(self, segment: Optional[str] = None) -> Dict[str, Any]:
        """Get user margins"""
        url = f"{self.base_url}/user/margins"
        params = {"segment": segment} if segment else {}
        response = await self.client.get(url, params=params, headers=self._get_headers())
        return response.json()
    
    # Orders APIs
    async def place_order(
        self,
        tradingsymbol: str,
        transaction_type: str,
        quantity: int,
        product: str,
        order_type: str,
        exchange: str,
        price: Optional[float] = None,
        trigger_price: Optional[float] = None,
        disclosed_quantity: Optional[int] = None,
        validity: Optional[str] = None,
        tag: Optional[str] = None
    ) -> Dict[str, Any]:
        """Place a new order"""
        url = f"{self.base_url}/orders/regular"
        data = {
            "tradingsymbol": tradingsymbol,
            "transaction_type": transaction_type,
            "quantity": quantity,
            "product": product,
            "order_type": order_type,
            "exchange": exchange
        }
        
        if price:
            data["price"] = price
        if trigger_price:
            data["trigger_price"] = trigger_price
        if disclosed_quantity:
            data["disclosed_quantity"] = disclosed_quantity
        if validity:
            data["validity"] = validity
        if tag:
            data["tag"] = tag
            
        response = await self.client.post(url, data=data, headers=self._get_headers())
        return response.json()
    
    async def modify_order(
        self,
        order_id: str,
        tradingsymbol: str,
        transaction_type: str,
        quantity: int,
        product: str,
        order_type: str,
        exchange: str,
        price: Optional[float] = None,
        trigger_price: Optional[float] = None,
        disclosed_quantity: Optional[int] = None,
        validity: Optional[str] = None
    ) -> Dict[str, Any]:
        """Modify an existing order"""
        url = f"{self.base_url}/orders/regular/{order_id}"
        data = {
            "tradingsymbol": tradingsymbol,
            "transaction_type": transaction_type,
            "quantity": quantity,
            "product": product,
            "order_type": order_type,
            "exchange": exchange
        }
        
        if price:
            data["price"] = price
        if trigger_price:
            data["trigger_price"] = trigger_price
        if disclosed_quantity:
            data["disclosed_quantity"] = disclosed_quantity
        if validity:
            data["validity"] = validity
            
        response = await self.client.put(url, data=data, headers=self._get_headers())
        return response.json()
    
    async def cancel_order(
        self, 
        order_id: str, 
        variety: Optional[str] = None
    ) -> Dict[str, Any]:
        """Cancel an order"""
        url = f"{self.base_url}/orders/regular/{order_id}"
        params = {"variety": variety} if variety else {}
        response = await self.client.delete(url, params=params, headers=self._get_headers())
        return response.json()
    
    async def get_orders(self) -> List[Dict[str, Any]]:
        """Get order history"""
        url = f"{self.base_url}/orders"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def get_order_history(self, order_id: str) -> List[Dict[str, Any]]:
        """Get order history for a specific order"""
        url = f"{self.base_url}/orders/{order_id}"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def get_trades(self) -> List[Dict[str, Any]]:
        """Get trade history"""
        url = f"{self.base_url}/trades"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def get_order_trades(self, order_id: str) -> List[Dict[str, Any]]:
        """Get trades for a specific order"""
        url = f"{self.base_url}/orders/{order_id}/trades"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    # Portfolio APIs
    async def get_holdings(self) -> Dict[str, Any]:
        """Get portfolio holdings"""
        url = f"{self.base_url}/portfolio/holdings"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def get_positions(self) -> Dict[str, Any]:
        """Get current positions"""
        url = f"{self.base_url}/portfolio/positions"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def convert_position(
        self,
        tradingsymbol: str,
        transaction_type: str,
        position_type: str,
        quantity: int,
        old_product: str,
        new_product: str,
        exchange: str
    ) -> Dict[str, Any]:
        """Convert position from one product to another"""
        url = f"{self.base_url}/portfolio/positions"
        data = {
            "tradingsymbol": tradingsymbol,
            "transaction_type": transaction_type,
            "position_type": position_type,
            "quantity": quantity,
            "old_product": old_product,
            "new_product": new_product,
            "exchange": exchange
        }
        
        response = await self.client.put(url, data=data, headers=self._get_headers())
        return response.json()
    
    # Market Data APIs
    async def get_quote(self, instruments: List[str]) -> Dict[str, Any]:
        """Get market quotes for instruments"""
        url = f"{self.base_url}/quote"
        params = {"i": instruments}
        response = await self.client.get(url, params=params, headers=self._get_headers())
        return response.json()
    
    async def get_ohlc(
        self,
        instruments: List[str],
        interval: str,
        from_date: str,
        to_date: str,
        continuous: bool = True
    ) -> Dict[str, Any]:
        """Get historical OHLC data"""
        url = f"{self.base_url}/chart/instruments/{interval}/{from_date}/{to_date}"
        params = {
            "i": instruments,
            "continuous": continuous
        }
        response = await self.client.get(url, params=params, headers=self._get_headers())
        return response.json()
    
    async def get_instruments(self, exchange: Optional[str] = None) -> List[Dict[str, Any]]:
        """Get instruments list"""
        url = f"{self.base_url}/instruments"
        params = {"exchange": exchange} if exchange else {}
        response = await self.client.get(url, params=params, headers=self._get_headers())
        return response.json()
    
    async def get_instruments_by_exchange(self, exchange: str) -> List[Dict[str, Any]]:
        """Get instruments for a specific exchange"""
        return await self.get_instruments(exchange)
    
    async def get_mutual_funds(self) -> List[Dict[str, Any]]:
        """Get mutual funds list"""
        url = f"{self.base_url}/mf/instruments"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def get_mf_holdings(self) -> Dict[str, Any]:
        """Get mutual fund holdings"""
        url = f"{self.base_url}/mf/holdings"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def place_mf_order(
        self,
        tradingsymbol: str,
        transaction_type: str,
        amount: float,
        tag: Optional[str] = None
    ) -> Dict[str, Any]:
        """Place mutual fund order"""
        url = f"{self.base_url}/mf/orders"
        data = {
            "tradingsymbol": tradingsymbol,
            "transaction_type": transaction_type,
            "amount": amount
        }
        if tag:
            data["tag"] = tag
            
        response = await self.client.post(url, data=data, headers=self._get_headers())
        return response.json()
    
    async def get_mf_orders(self) -> List[Dict[str, Any]]:
        """Get mutual fund orders"""
        url = f"{self.base_url}/mf/orders"
        response = await self.client.get(url, headers=self._get_headers())
        return response.json()
    
    async def cancel_mf_order(self, order_id: str) -> Dict[str, Any]:
        """Cancel mutual fund order"""
        url = f"{self.base_url}/mf/orders/{order_id}"
        response = await self.client.delete(url, headers=self._get_headers())
        return response.json()
    
    async def __aenter__(self):
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        await self.client.aclose() 
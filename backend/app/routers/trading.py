from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Dict, Any, Optional
from pydantic import BaseModel
from ..services.kite_connect import KiteConnectService
from ..services.auth import get_current_user
from ..models.user import User
from ..core.database import get_database
from motor.motor_asyncio import AsyncIOMotorDatabase

router = APIRouter(prefix="/trading", tags=["trading"])


class OrderRequest(BaseModel):
    tradingsymbol: str
    transaction_type: str  # BUY or SELL
    quantity: int
    product: str = "CNC"  # CNC, MIS, NRML
    order_type: str = "MARKET"  # MARKET, LIMIT, SL, SL-M
    exchange: str = "NSE"
    price: Optional[float] = None
    trigger_price: Optional[float] = None
    disclosed_quantity: Optional[int] = None
    validity: Optional[str] = None
    tag: Optional[str] = None


class ModifyOrderRequest(BaseModel):
    tradingsymbol: str
    transaction_type: str
    quantity: int
    product: str
    order_type: str
    exchange: str
    price: Optional[float] = None
    trigger_price: Optional[float] = None
    disclosed_quantity: Optional[int] = None
    validity: Optional[str] = None


async def get_data_from_db(db: AsyncIOMotorDatabase, collection: str):
    """Get data from database"""
    cursor = db[collection].find({}).sort("created_at", -1)
    data = await cursor.to_list(length=50)
    return {"data": data}


@router.get("/login-url")
async def get_login_url():
    """Get Zerodha login URL"""
    async with KiteConnectService() as kite:
        login_url = await kite.get_login_url()
        return {"login_url": login_url}


@router.post("/session")
async def generate_session(
    request_token: str,
    api_secret: str
):
    """Generate session using request token"""
    async with KiteConnectService() as kite:
        session = await kite.generate_session(request_token, api_secret)
        return session


@router.get("/profile")
async def get_profile(current_user: User = Depends(get_current_user)):
    """Get user profile"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        profile = await kite.get_profile()
        return profile


@router.get("/margins")
async def get_margins(
    segment: Optional[str] = None,
    current_user: User = Depends(get_current_user)
):
    """Get user margins"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        margins = await kite.get_margins(segment)
        return margins


@router.post("/orders")
async def place_order(
    order: OrderRequest,
    current_user: User = Depends(get_current_user)
):
    """Place a new order"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        result = await kite.place_order(
            tradingsymbol=order.tradingsymbol,
            transaction_type=order.transaction_type,
            quantity=order.quantity,
            product=order.product,
            order_type=order.order_type,
            exchange=order.exchange,
            price=order.price,
            trigger_price=order.trigger_price,
            disclosed_quantity=order.disclosed_quantity,
            validity=order.validity,
            tag=order.tag
        )
        return result


@router.put("/orders/{order_id}")
async def modify_order(
    order_id: str,
    order: ModifyOrderRequest,
    current_user: User = Depends(get_current_user)
):
    """Modify an existing order"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        result = await kite.modify_order(
            order_id=order_id,
            tradingsymbol=order.tradingsymbol,
            transaction_type=order.transaction_type,
            quantity=order.quantity,
            product=order.product,
            order_type=order.order_type,
            exchange=order.exchange,
            price=order.price,
            trigger_price=order.trigger_price,
            disclosed_quantity=order.disclosed_quantity,
            validity=order.validity
        )
        return result


@router.delete("/orders/{order_id}")
async def cancel_order(
    order_id: str,
    variety: Optional[str] = None,
    current_user: User = Depends(get_current_user)
):
    """Cancel an order"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        result = await kite.cancel_order(order_id, variety)
        return result


@router.get("/orders")
async def get_orders(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get order history from database"""
    return await get_data_from_db(db, "orders")


@router.get("/orders/{order_id}")
async def get_order_history(
    order_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get order history for a specific order"""
    # TODO: Implement specific order history
    pass


@router.get("/trades")
async def get_trades(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get trade history from database"""
    return await get_data_from_db(db, "trades")


@router.get("/orders/{order_id}/trades")
async def get_order_trades(
    order_id: str,
    current_user: User = Depends(get_current_user)
):
    """Get trades for a specific order"""
    # TODO: Implement order-specific trades
    pass


@router.get("/holdings")
async def get_holdings(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get portfolio holdings from database"""
    return await get_data_from_db(db, "holdings")


@router.get("/positions")
async def get_positions(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get current positions from database"""
    return await get_data_from_db(db, "positions")


@router.put("/positions/convert")
async def convert_position(
    tradingsymbol: str,
    transaction_type: str,
    position_type: str,
    quantity: int,
    old_product: str,
    new_product: str,
    exchange: str,
    current_user: User = Depends(get_current_user)
):
    """Convert position from one product to another"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        result = await kite.convert_position(
            tradingsymbol=tradingsymbol,
            transaction_type=transaction_type,
            position_type=position_type,
            quantity=quantity,
            old_product=old_product,
            new_product=new_product,
            exchange=exchange
        )
        return result


@router.get("/quote")
async def get_quote(
    instruments: List[str],
    current_user: User = Depends(get_current_user)
):
    """Get quote for instruments"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        quotes = await kite.get_quote(instruments)
        return quotes


@router.get("/historical")
async def get_historical_data(
    instruments: List[str],
    interval: str,
    from_date: str,
    to_date: str,
    continuous: bool = True,
    current_user: User = Depends(get_current_user)
):
    """Get historical data"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        data = await kite.get_historical_data(
            instruments=instruments,
            interval=interval,
            from_date=from_date,
            to_date=to_date,
            continuous=continuous
        )
        return data


@router.get("/instruments")
async def get_instruments(
    exchange: Optional[str] = None,
    current_user: User = Depends(get_current_user)
):
    """Get instruments"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        instruments = await kite.get_instruments(exchange)
        return instruments


@router.get("/mutual-funds")
async def get_mutual_funds(current_user: User = Depends(get_current_user)):
    """Get mutual funds"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        funds = await kite.get_mutual_funds()
        return funds


@router.get("/mutual-funds/holdings")
async def get_mf_holdings(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get mutual fund holdings from database"""
    return await get_data_from_db(db, "mutual_funds")


@router.post("/mutual-funds/orders")
async def place_mf_order(
    tradingsymbol: str,
    transaction_type: str,
    amount: float,
    tag: Optional[str] = None,
    current_user: User = Depends(get_current_user)
):
    """Place mutual fund order"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        result = await kite.place_mf_order(
            tradingsymbol=tradingsymbol,
            transaction_type=transaction_type,
            amount=amount,
            tag=tag
        )
        return result


@router.get("/mutual-funds/orders")
async def get_mf_orders(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get mutual fund orders from database"""
    return await get_data_from_db(db, "mf_orders")


@router.delete("/mutual-funds/orders/{order_id}")
async def cancel_mf_order(
    order_id: str,
    current_user: User = Depends(get_current_user)
):
    """Cancel mutual fund order"""
    async with KiteConnectService(current_user.kite_access_token) as kite:
        result = await kite.cancel_mf_order(order_id)
        return result 
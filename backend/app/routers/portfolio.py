from fastapi import APIRouter, Depends
from ..services.auth import get_current_user
from ..models.user import User
from ..core.database import get_database
from motor.motor_asyncio import AsyncIOMotorDatabase

router = APIRouter(prefix="/portfolio", tags=["portfolio"])


async def get_data_from_db(db: AsyncIOMotorDatabase, collection: str):
    """Get data from database"""
    cursor = db[collection].find({}).sort("created_at", -1)
    data = await cursor.to_list(length=50)
    return {"data": data}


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


@router.get("/mutual-funds/holdings")
async def get_mf_holdings(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get mutual fund holdings from database"""
    return await get_data_from_db(db, "mutual_funds")


@router.get("/summary")
async def get_portfolio_summary(
    current_user: User = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get portfolio summary with holdings and positions from database"""
    holdings = await get_data_from_db(db, "holdings")
    positions = await get_data_from_db(db, "positions")
    mf_holdings = await get_data_from_db(db, "mutual_funds")
    
    return {
        "holdings": holdings,
        "positions": positions,
        "mutual_funds": mf_holdings,
        "summary": {
            "total_holdings": len(holdings.get("data", [])),
            "total_positions": len(positions.get("data", [])),
            "total_mf_holdings": len(mf_holdings.get("data", []))
        }
    }


@router.get("/positions/{symbol}")
async def get_position(
    symbol: str,
    current_user: User = Depends(get_current_user)
):
    """Get specific position details"""
    # TODO: Implement position retrieval
    pass 
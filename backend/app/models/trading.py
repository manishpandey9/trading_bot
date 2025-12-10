from pydantic import BaseModel, Field, field_validator, ConfigDict
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from bson import ObjectId


class OrderType(str, Enum):
    """Order types"""
    MARKET = "market"
    LIMIT = "limit"
    STOP = "stop"
    STOP_LIMIT = "stop_limit"


class OrderSide(str, Enum):
    """Order sides"""
    BUY = "buy"
    SELL = "sell"


class OrderStatus(str, Enum):
    """Order statuses"""
    PENDING = "pending"
    FILLED = "filled"
    CANCELLED = "cancelled"
    REJECTED = "rejected"


class StrategyType(str, Enum):
    """Strategy types"""
    MOVING_AVERAGE = "moving_average"
    RSI = "rsi"
    MACD = "macd"
    BOLLINGER_BANDS = "bollinger_bands"
    CUSTOM = "custom"


class Trade(BaseModel):
    """Trade model"""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    user_id: str
    symbol: str
    side: OrderSide
    quantity: float
    price: float
    order_type: OrderType
    status: OrderStatus
    strategy_id: Optional[str] = None
    executed_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    @field_validator('id', 'user_id', 'strategy_id', mode='before')
    @classmethod
    def validate_object_id(cls, v):
        if v is None:
            return v
        if isinstance(v, ObjectId):
            return str(v)
        return v
    
    model_config = ConfigDict(
        validate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )


class Portfolio(BaseModel):
    """Portfolio model"""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    user_id: str
    symbol: str
    quantity: float
    average_price: float
    current_price: Optional[float] = None
    total_value: Optional[float] = None
    unrealized_pnl: Optional[float] = None
    last_updated: datetime = Field(default_factory=datetime.utcnow)
    
    @field_validator('id', 'user_id', mode='before')
    @classmethod
    def validate_object_id(cls, v):
        if isinstance(v, ObjectId):
            return str(v)
        return v
    
    model_config = ConfigDict(
        validate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )


class Strategy(BaseModel):
    """Trading strategy model"""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    user_id: str
    name: str
    description: Optional[str] = None
    strategy_type: StrategyType
    parameters: Dict[str, Any] = {}
    symbols: List[str] = []
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    @field_validator('id', 'user_id', mode='before')
    @classmethod
    def validate_object_id(cls, v):
        if isinstance(v, ObjectId):
            return str(v)
        return v
    
    model_config = ConfigDict(
        validate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )


class StrategyCreate(BaseModel):
    """Strategy creation model"""
    name: str
    description: Optional[str] = None
    strategy_type: StrategyType
    parameters: Dict[str, Any] = {}
    symbols: List[str] = []


class StrategyUpdate(BaseModel):
    """Strategy update model"""
    name: Optional[str] = None
    description: Optional[str] = None
    parameters: Optional[Dict[str, Any]] = None
    symbols: Optional[List[str]] = None
    is_active: Optional[bool] = None


class MarketData(BaseModel):
    """Market data model"""
    symbol: str
    price: float
    volume: int
    timestamp: datetime
    open: float
    high: float
    low: float
    close: float


class MarketIndex(str, Enum):
    """Market indices"""
    NIFTY50 = "NIFTY 50"
    SENSEX = "SENSEX"
    BANKNIFTY = "BANK NIFTY"
    NIFTYIT = "NIFTY IT"


class RecommendationType(str, Enum):
    """Recommendation types"""
    BUY = "BUY"
    SELL = "SELL"
    HOLD = "HOLD"


class StockAnalysis(BaseModel):
    """Stock analysis model"""
    symbol: str
    company_name: str
    sector: str
    current_price: float
    target_price: float
    stop_loss: float
    recommendation: RecommendationType
    confidence_score: float  # 0-100
    analysis_summary: str
    last_updated: datetime = Field(default_factory=datetime.utcnow)


class MarketRecommendation(BaseModel):
    """Market recommendation model"""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    symbol: str
    company_name: str
    sector: str
    current_price: float
    change_percent: float
    recommendation: RecommendationType
    target_price: float
    stop_loss: float
    confidence_score: float  # 0-100
    analysis_summary: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    @field_validator('id', mode='before')
    @classmethod
    def validate_object_id(cls, v):
        if isinstance(v, ObjectId):
            return str(v)
        return v
    
    model_config = ConfigDict(
        validate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )


class BulkOrderRequest(BaseModel):
    """Bulk order request model"""
    orders: List[Dict[str, Any]]  # List of order parameters


class MarketOverview(BaseModel):
    """Market overview model"""
    nifty50: float
    nifty50_change: float
    sensex: float
    sensex_change: float
    bank_nifty: float
    bank_nifty_change: float
    nifty_it: float
    nifty_it_change: float
    last_updated: datetime = Field(default_factory=datetime.utcnow)


class NotificationPreference(BaseModel):
    """Notification preferences model"""
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    user_id: str
    email_notifications: bool = True
    push_notifications: bool = True
    sms_notifications: bool = False
    notification_frequency: str = "realtime"  # realtime, hourly, daily
    # Only notify for recommendations above this score
    min_confidence_score: float = 75.0
    
    @field_validator('id', 'user_id', mode='before')
    @classmethod
    def validate_object_id(cls, v):
        if isinstance(v, ObjectId):
            return str(v)
        return v
    
    model_config = ConfigDict(
        validate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str}
    )

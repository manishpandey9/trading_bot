import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
    ArrowUpIcon,
    ArrowDownIcon,
    MinusIcon,
    PlusIcon,
} from "@heroicons/react/24/solid";

interface Recommendation {
    id: string;
    symbol: string;
    company_name: string;
    sector: string;
    current_price: number;
    change_percent: number;
    recommendation: "BUY" | "SELL";
    target_price: number;
    stop_loss: number;
    confidence_score: number;
    analysis_summary: string;
}

interface OrderItem {
    symbol: string;
    quantity: number;
    price: number;
    type: "BUY" | "SELL";
}

export default function Recommendations() {
    const [selectedOrders, setSelectedOrders] = useState<
        Record<string, OrderItem>
    >({});

    const { data: buyRecommendations, isLoading: buyLoading } = useQuery<
        Recommendation[]
    >({
        queryKey: ["recommendations", "BUY"],
        queryFn: async () => {
            const response = await fetch(
                "http://localhost:8000/api/market-data/recommendations?recommendation_type=BUY"
            );
            if (!response.ok) {
                throw new Error("Failed to fetch buy recommendations");
            }
            return response.json();
        },
        refetchInterval: 300000, // Refresh every 5 minutes
    });

    const { data: sellRecommendations, isLoading: sellLoading } = useQuery<
        Recommendation[]
    >({
        queryKey: ["recommendations", "SELL"],
        queryFn: async () => {
            const response = await fetch(
                "http://localhost:8000/api/market-data/recommendations?recommendation_type=SELL"
            );
            if (!response.ok) {
                throw new Error("Failed to fetch sell recommendations");
            }
            return response.json();
        },
        refetchInterval: 300000, // Refresh every 5 minutes
    });

    const bulkOrderMutation = useMutation({
        mutationFn: async (orders: OrderItem[]) => {
            const response = await fetch(
                "http://localhost:8000/api/market-data/orders/bulk",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ orders }),
                }
            );
            if (!response.ok) {
                throw new Error("Failed to place orders");
            }
            return response.json();
        },
        onSuccess: () => {
            setSelectedOrders({});
        },
    });

    const updateQuantity = (
        recommendation: Recommendation,
        delta: number
    ) => {
        const currentOrder = selectedOrders[recommendation.symbol] || {
            symbol: recommendation.symbol,
            quantity: 0,
            price: recommendation.current_price,
            type: recommendation.recommendation,
        };

        const newQuantity = Math.max(0, currentOrder.quantity + delta);

        if (newQuantity === 0) {
            const newOrders = { ...selectedOrders };
            delete newOrders[recommendation.symbol];
            setSelectedOrders(newOrders);
        } else {
            setSelectedOrders({
                ...selectedOrders,
                [recommendation.symbol]: {
                    ...currentOrder,
                    quantity: newQuantity,
                },
            });
        }
    };

    const placeAllOrders = () => {
        const orders = Object.values(selectedOrders);
        if (orders.length > 0) {
            bulkOrderMutation.mutate(orders);
        }
    };

    const renderRecommendationCard = (recommendation: Recommendation) => {
        const order = selectedOrders[recommendation.symbol];
        const quantity = order?.quantity || 0;

        return (
            <div
                key={recommendation.id}
                className="bg-white rounded-lg shadow-sm p-4"
            >
                <div className="flex items-center justify-between mb-2">
                    <div>
                        <h3 className="text-lg font-semibold">
                            {recommendation.symbol}
                        </h3>
                        <p className="text-sm text-gray-500">
                            {recommendation.company_name}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-semibold">
                            ₹
                            {recommendation.current_price.toLocaleString(
                                "en-IN",
                                {
                                    maximumFractionDigits: 2,
                                }
                            )}
                        </p>
                        <span
                            className={`inline-flex items-center px-2 py-0.5 
                            rounded text-xs font-medium ${
                                recommendation.change_percent >= 0
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                            }`}
                        >
                            {recommendation.change_percent >= 0 ? (
                                <ArrowUpIcon className="w-3 h-3 mr-1" />
                            ) : (
                                <ArrowDownIcon className="w-3 h-3 mr-1" />
                            )}
                            {Math.abs(
                                recommendation.change_percent
                            ).toFixed(2)}
                            %
                        </span>
                    </div>
                </div>

                <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Target</span>
                        <span className="font-medium">
                            ₹{recommendation.target_price}
                        </span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Stop Loss</span>
                        <span className="font-medium">
                            ₹{recommendation.stop_loss}
                        </span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                            AI Confidence
                        </span>
                        <span className="font-medium">
                            {recommendation.confidence_score}%
                        </span>
                    </div>
                </div>

                <p className="mt-4 text-sm text-gray-600">
                    {recommendation.analysis_summary}
                </p>

                <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() =>
                                updateQuantity(recommendation, -1)
                            }
                            className="p-1 rounded-full bg-gray-100 
                            hover:bg-gray-200"
                        >
                            <MinusIcon className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-medium">
                            {quantity}
                        </span>
                        <button
                            onClick={() =>
                                updateQuantity(recommendation, 1)
                            }
                            className="p-1 rounded-full bg-gray-100 
                            hover:bg-gray-200"
                        >
                            <PlusIcon className="w-4 h-4" />
                        </button>
                    </div>
                    <button
                        onClick={() =>
                            bulkOrderMutation.mutate([
                                {
                                    symbol: recommendation.symbol,
                                    quantity,
                                    price: recommendation.current_price,
                                    type: recommendation.recommendation,
                                },
                            ])
                        }
                        disabled={quantity === 0}
                        className={`px-4 py-2 rounded-lg text-sm font-medium 
                        ${
                            quantity === 0
                                ? "bg-gray-100 text-gray-400"
                                : recommendation.recommendation ===
                                  "BUY"
                                ? "bg-green-600 text-white hover:bg-green-700"
                                : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                    >
                        Place {recommendation.recommendation} Order
                    </button>
                </div>
            </div>
        );
    };

    if (buyLoading || sellLoading) {
        return (
            <div className="animate-pulse space-y-4">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="h-64 bg-gray-200 rounded-lg"
                    ></div>
                ))}
            </div>
        );
    }

    const hasSelectedOrders = Object.keys(selectedOrders).length > 0;

    return (
        <div className="space-y-6">
            {/* Buy Recommendations */}
            <div>
                <h2 className="text-xl font-semibold mb-4">
                    Buy Recommendations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {buyRecommendations?.map(renderRecommendationCard)}
                </div>
            </div>

            {/* Sell Recommendations */}
            <div>
                <h2 className="text-xl font-semibold mb-4">
                    Sell Recommendations
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sellRecommendations?.map(renderRecommendationCard)}
                </div>
            </div>

            {/* Bulk Order Button */}
            {hasSelectedOrders && (
                <div className="fixed bottom-4 right-4">
                    <button
                        onClick={placeAllOrders}
                        className="px-6 py-3 bg-blue-600 text-white 
                        rounded-lg shadow-lg hover:bg-blue-700 
                        font-medium"
                    >
                        Place All Orders (
                        {Object.keys(selectedOrders).length})
                    </button>
                </div>
            )}
        </div>
    );
} 
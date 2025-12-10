import { useQuery } from "@tanstack/react-query";
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";
import { marketAPI } from "@/services/api";

interface MarketOverview {
    nifty50: number;
    nifty50_change: number;
    sensex: number;
    sensex_change: number;
    bank_nifty: number;
    bank_nifty_change: number;
    nifty_it: number;
    nifty_it_change: number;
    last_updated: string;
}

export default function MarketOverview() {
    const { data, isLoading } = useQuery<MarketOverview>({
        queryKey: ["marketOverview"],
        queryFn: () => marketAPI.getOverview(),
        refetchInterval: 60000, // Refresh every minute
    });

    if (isLoading) {
        return (
            <div className="animate-pulse">
                <div className="h-24 bg-gray-200 rounded-lg"></div>
            </div>
        );
    }

    if (!data) {
        return null;
    }

    const indices = [
        {
            name: "NIFTY 50",
            value: data.nifty50,
            change: data.nifty50_change,
        },
        {
            name: "SENSEX",
            value: data.sensex,
            change: data.sensex_change,
        },
        {
            name: "BANK NIFTY",
            value: data.bank_nifty,
            change: data.bank_nifty_change,
        },
        {
            name: "NIFTY IT",
            value: data.nifty_it,
            change: data.nifty_it_change,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {indices.map((index) => (
                <div
                    key={index.name}
                    className="bg-white rounded-lg shadow-sm p-4"
                >
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-500">
                            {index.name}
                        </h3>
                        <span
                            className={`inline-flex items-center px-2 py-0.5 
                            rounded text-xs font-medium ${
                                index.change >= 0
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                            }`}
                        >
                            {index.change >= 0 ? (
                                <ArrowUpIcon className="w-3 h-3 mr-1" />
                            ) : (
                                <ArrowDownIcon className="w-3 h-3 mr-1" />
                            )}
                            {Math.abs(index.change).toFixed(2)}%
                        </span>
                    </div>
                    <p className="mt-1 text-2xl font-semibold">
                        {index.value.toLocaleString("en-IN", {
                            maximumFractionDigits: 2,
                        })}
                    </p>
                </div>
            ))}
        </div>
    );
} 
import { useEffect, useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../api/client';

interface ChartPoint {
    date: string;
    rate: number;
}

const CurrencyTrendChart = ({ base, symbol }: { base: string, symbol: string }) => {
    const [chartData, setChartData] = useState<ChartPoint[]>([]);
    const [range, setRange] = useState('7'); // Default 3 days
    const [loading, setLoading] = useState(true);

    // Helper to calculate the start date based on the range string
    const getStartDate = (days: string) => {
        const date = new Date();
        if (days === '1y') {
            date.setFullYear(date.getFullYear() - 1);
        } else if (days === '3y') {
            date.setFullYear(date.getFullYear() - 3);
        } else {
            date.setDate(date.getDate() - parseInt(days));
        }
        return date.toISOString().split('T')[0]; // Returns YYYY-MM-DD
    };

    useEffect(() => {
        const fetchData = async () => {
            // 1. Calculate it first
            const calculatedDate = getStartDate(range);

            // 2. Debug: check your console to make sure this isn't undefined
            console.log("Fetching data for date:", calculatedDate);

            if (!calculatedDate) return;

            setLoading(true);
            try {
                // 3. Pass the calculated string
                const res = await api.getHistoricalData(base, symbol, calculatedDate);
                if (res && res.rates) {
                    const transformed: ChartPoint[] = Object.entries(res.rates).map(([date, rateObj]) => ({
                        date: range === '1y' || range === '3y' ? date.split('-').join('/') : date.split('-').slice(1).join('/'),
                        rate: Object.values(rateObj as Record<string, number>)[0]
                    }));
                    setChartData(transformed);
                }
            } catch (err) {
                console.error("API Error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [base, symbol, range]);

    // Memoize domain calculation for performance
    const domain = useMemo(() => {
        if (!chartData || chartData.length === 0) return { min: 0, max: 0 };
        const rates = chartData.map(d => d.rate);
        const min = Math.min(...rates);
        const max = Math.max(...rates);
        return { min: min * 0.995, max: max * 1.005 };
    }, [chartData]);

    return (
        <div className="w-full h-full bg-white p-6 rounded-2xl shadow-xl border border-indigo-100 flex flex-col">
            {/* Header with Dropdown */}
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-800">{base} → {symbol}</h3>
                    <p className="text-xs text-indigo-600 font-medium">Historical Exchange Rate</p>
                </div>

                <select
                    value={range}
                    onChange={(e) => setRange(e.target.value)}
                    className="bg-indigo-50 border-2 border-indigo-200 text-gray-700 text-sm font-medium rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none hover:border-indigo-300 transition-colors"
                >
                    <option value="7">7 Days</option>
                    <option value="30">30 Days</option>
                    <option value="1y">1 Year</option>
                    <option value="3y">3 Years</option>
                </select>
            </div>

            {/* Chart Area */}
            <div className="flex-1 w-full min-h-[300px]">{loading ? (
                <div className="h-full w-full flex items-center justify-center text-indigo-500 font-medium">
                    Loading chart data...
                </div>
            ) : chartData ? (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e7ff" />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 12 }}
                            interval={range === '1y' ? 'preserveStartEnd' : 'preserveEnd'}
                        />
                        <YAxis domain={[domain.min, domain.max]} hide={true} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="rate"
                            stroke="#4f46e5"
                            strokeWidth={3}
                            fill="url(#colorRate)"
                            animationDuration={1000}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-full text-gray-400">No data available</div>
            )}
            </div>
        </div>
    );
};

export default CurrencyTrendChart;

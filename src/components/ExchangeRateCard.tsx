import { ArrowRight, Calendar, TrendingUp } from 'lucide-react';

export type CurrencyData = { base: string, date: string, rates: Record<string, number> };

const CurrencyRateCard = ({ data, amount: customAmount = 1 }: { data: CurrencyData, amount?: number }) => {
  // Destructure the new data structure
  const { base, date, rates } = data;

  // Get the target currency and its rate (assuming one rate in the object)
  const targetCurrency = Object.keys(rates)[0];
  const rateValue = rates[targetCurrency];

  // Calculate converted amount
  const convertedAmount = customAmount * rateValue;

  return (
    <div className="h-full bg-white shadow-2xl rounded-2xl overflow-hidden border border-indigo-100 flex flex-col">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6">
        <div className="flex justify-between items-center text-white/90 text-xs font-semibold uppercase tracking-wider mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span>Exchange Rate</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
        </div>
        <div className="mt-2 flex flex-col items-center gap-3 text-white">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">{customAmount.toLocaleString()}</span>
            <span className="text-xl font-medium bg-white/20 px-3 py-1 rounded-lg">{base}</span>
          </div>
          <ArrowRight className="w-6 h-6 text-white/70 rotate-90" />
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold">{convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}</span>
            <span className="text-xl font-medium bg-white/20 px-3 py-1 rounded-lg">{targetCurrency}</span>
          </div>
        </div>
      </div>

      {/* Conversion Section */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
            <p className="text-xs text-indigo-600 font-semibold mb-1 uppercase tracking-wide">You Send</p>
            <p className="text-2xl font-bold text-gray-800">{customAmount.toLocaleString()} {base}</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <p className="text-xs text-blue-600 font-semibold mb-1 uppercase tracking-wide">They Receive</p>
            <p className="text-2xl font-bold text-gray-800">{convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })} {targetCurrency}</p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-2">Exchange Rate</p>
            <p className="font-mono text-sm bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-semibold inline-block">
              1 {base} = {rateValue.toFixed(6)} {targetCurrency}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyRateCard;

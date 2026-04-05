import { useEffect, useState } from "react";
import { api } from "./api/client"
import ExchangeRateCard from "./components/ExchangeRateCard";
import { ArrowLeftRight, TrendingUp, BarChart3, Coins, DollarSign } from "lucide-react";
import CurrencyTable from "./components/CurrencyTable";
import CurrencyTrendChart from "./components/CurrencyTerndChart";



function App() {

  const [codes, setCodes] = useState<Record<string, string> | null>(null);
  const [selectedCurrencyFrom, setSelectedCurrencyFrom] = useState('EUR')
  const [selectedCurrencyTo, setSelectedCurrencyTo] = useState('USD')
  const [amount, setAmount] = useState<string>('1')
  const [exchangeRate, setExchangeRate] = useState<any>(null)
  const [exchangeRateForAll, setExchangeRateForAll] = useState<any>(null)

  useEffect(() => {
    const fetchCodes = async () => {
      const res = await getRealExistedCurrencies();
      if (res) setCodes(res)
    }
    fetchCodes()
  }, [])

  useEffect(() => {
    if (selectedCurrencyFrom && selectedCurrencyTo) {
      GetExchangeRate(selectedCurrencyFrom, selectedCurrencyTo)
      GetExchangeRateForAll(selectedCurrencyFrom)
    }
  }, [selectedCurrencyFrom, selectedCurrencyTo])

  const handleAmountChange = (value: string) => {
    // Allow only numbers and one decimal point
    const regex = /^\d*\.?\d*$/;
    if (regex.test(value) || value === '') {
      setAmount(value);
    }
  }

  const swapCurrencies = () => {
    const temp = selectedCurrencyFrom;
    setSelectedCurrencyFrom(selectedCurrencyTo);
    setSelectedCurrencyTo(temp);
  }

  const GetExchangeRate = async (curr1: string, curr2: string) => {
    const res = await api.getCurrencyExchangeRate(curr1, curr2);
    if (!res) {
      setExchangeRate(null);
      return;
    }
    setExchangeRate(res);
  }

  const GetExchangeRateForAll = async (base: string) => {
    const res = await api.getCurrencyExchangeRateForAll(base);
    if (!res) {
      setExchangeRateForAll(null);
      return;
    }
    setExchangeRateForAll(res);
  }

  const getRealExistedCurrencies = async () => {
    const res = await api.getRealExistedCurrencies();
    return res
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 shadow-lg">
        <div className="max-w-[1920px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Coins className="w-8 h-8 text-white" />
              <div>
                <h1 className="text-2xl font-bold text-white">Forex Dashboard</h1>
                <p className="text-indigo-100 text-xs">Real-time currency exchange rates</p>
              </div>
            </div>

            {/* Inline Currency Converter Controls */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <DollarSign className="w-4 h-4 text-white" />
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="Amount"
                  className="w-24 bg-white/20 border-0 text-white placeholder-indigo-200 font-bold text-lg focus:outline-none focus:ring-2 focus:ring-white/30 rounded px-2 py-1"
                />
              </div>

              <select
                value={selectedCurrencyFrom}
                onChange={(e) => setSelectedCurrencyFrom(e.target.value)}
                className="px-3 py-2 border-0 bg-white/90 rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-gray-800 font-semibold hover:bg-white transition-colors"
              >
                <option value="">From Currency</option>
                {codes && Object.entries(codes).map(([code, name]) => (
                  <option key={code} value={code}>{code}</option>
                ))}
              </select>

              <button
                disabled={!selectedCurrencyFrom || !selectedCurrencyTo}
                className="p-2 bg-white/20 backdrop-blur-sm text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/30 transition-all"
                onClick={swapCurrencies}
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>

              <select
                value={selectedCurrencyTo}
                onChange={(e) => setSelectedCurrencyTo(e.target.value)}
                className="px-3 py-2 border-0 bg-white/90 rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-gray-800 font-semibold hover:bg-white transition-colors"
              >
                <option value="">To Currency</option>
                {codes && Object.entries(codes).map(([code, name]) => (
                  <option key={code} value={code}>{code}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid Layout */}
      <div className="max-w-[1920px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* Left Column - Exchange Rate Card */}
          <div className="xl:col-span-1">
            {exchangeRate ? (
              <ExchangeRateCard data={exchangeRate} amount={parseFloat(amount) || 1} />
            ) : selectedCurrencyFrom && selectedCurrencyTo ? (
              <div className="bg-white rounded-2xl shadow-xl border border-red-200 p-8 h-full flex items-center justify-center">
                <p className="text-red-600 font-medium">Failed to fetch exchange rate</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 p-8 h-full flex items-center justify-center">
                <p className="text-gray-400">Select currencies to see exchange rate</p>
              </div>
            )}
          </div>

          {/* Right Column - Historical Chart */}
          <div className="xl:col-span-2">
            {selectedCurrencyFrom && selectedCurrencyTo ? (
              <CurrencyTrendChart base={selectedCurrencyFrom} symbol={selectedCurrencyTo} />
            ) : (
              <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 p-8 h-full flex items-center justify-center">
                <p className="text-gray-400">Select currencies to see historical chart</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row - All Exchange Rates Table */}
        <div className="mt-6">
          {exchangeRateForAll ? (
            <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                <h2 className="text-xl font-semibold text-gray-800">All Exchange Rates for {selectedCurrencyFrom}</h2>
              </div>
              <CurrencyTable data={exchangeRateForAll} />
            </div>
          ) : selectedCurrencyFrom ? (
            <div className="bg-white rounded-2xl shadow-xl border border-red-200 p-8">
              <p className="text-red-600 font-medium text-center">Failed to fetch exchange rates</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 p-8">
              <p className="text-gray-400 text-center">Select a base currency to see all exchange rates</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

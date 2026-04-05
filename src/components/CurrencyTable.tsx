import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api/client';

interface CurrencyData {
    base: string;
    date: string;
    rates: Record<string, number>;
}


const CurrencyTable = ({ data }: { data: CurrencyData }) => {
    const { base, date, rates } = data;

    const [codes, setCodes] = useState(null)

    useEffect(() => {
        const fetchCodes = async () => {
            const res = await api.getRealExistedCurrencies()
            if (res) setCodes(res)
        }
        fetchCodes()
    }, [])

    // Convert the rates object into a sorted array of [code, value] pairs
    const rateEntries = Object.entries(rates).sort((a, b) => a[0].localeCompare(b[0]));

    return (
        <div className="w-full">
            <div className="overflow-x-auto rounded-xl border border-indigo-100 max-h-[500px] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 z-10">
                        <tr className="bg-gradient-to-r from-indigo-600 to-blue-600">
                            <th className="px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider">
                                <div className="flex items-center gap-2">
                                    <DollarSign className="w-4 h-4" />
                                    Currency
                                </div>
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider">
                                <div className="flex items-center gap-2">
                                    Name
                                </div>
                            </th>
                            <th className="px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider text-right">
                                <div className="flex items-center gap-2 justify-end">
                                    <TrendingUp className="w-4 h-4" />
                                    Rate (per 1 {base})
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-indigo-100 bg-white">
                        {rateEntries.map(([code, value], index) => (
                            <tr
                                key={code}
                                className={`hover:bg-indigo-50 transition-all duration-150 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    }`}
                            >
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
                                            {code.substring(0, 2)}
                                        </div>
                                        <span className="font-semibold text-gray-800">{code}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    {codes && (<span className='text-sm text-gray-600'>{codes[code]}</span>)}
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <span className="font-mono font-semibold text-gray-800">
                                            {value.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 6 })}
                                        </span>
                                        {value > 1 ? (
                                            <TrendingUp className="w-4 h-4 text-green-500" />
                                        ) : (
                                            <TrendingDown className="w-4 h-4 text-blue-500" />
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-500">
                <DollarSign className="w-4 h-4" />
                <p>
                    Showing {rateEntries.length} exchange rates • Base: <span className="font-semibold text-indigo-600">{base}</span> • Updated: {date}
                </p>
            </div>
        </div>
    );
};

export default CurrencyTable;

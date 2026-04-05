import axios from "axios";

export const http = axios.create({
  baseURL: "https://api.frankfurter.dev/v1",
  timeout: 5000,
});

export const api = {
  getRealExistedCurrencies: async () => {
    const res = await http.get(`/currencies`);
    return res.data;
  },
  getCurrencyExchangeRate: async (
    from_currency: string,
    to_currecny: string,
  ) => {
    try {
      const res = await http.get(
        `/latest?base=${from_currency}&symbols=${to_currecny}`,
      );
      return res.data;
    } catch (error: any) {
      console.error(error.message);
      return null;
    }
  },
  getCurrencyExchangeRateForAll: async (base: string) => {
    try {
      const res = await http.get(`/latest?base=${base}`);
      return res.data;
    } catch (error: any) {
      console.error(error.message);
      return null;
    }
  },
  getHistoricalData: async (
    base: string,
    symbol: string,
    startDate: string,
  ) => {
    try {
      // We use the startDate passed from the component
      const res = await http.get(
        `/${startDate}..?base=${base}&symbols=${symbol}`,
      );
      return res.data;
    } catch (error: any) {
      console.error(error.message);
      return null;
    }
  },
};

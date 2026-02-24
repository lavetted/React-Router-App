import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Price() {
  const { symbol } = useParams();
  const url = `https://api.coinbase.com/v2/exchange-rates?currency=${symbol}`;

  const [coin, setCoin] = useState(null);

  const getCoin = async () => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setCoin(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    getCoin();
  }, [symbol]);

  if (!coin) return <h1>Loading...</h1>;

  return (
    <div>
      <h1>{symbol}/USD</h1>
      <h2>{coin.data.rates.USD}</h2>
    </div>
  );
}

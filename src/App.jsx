import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://api.exchangerate-api.com/v4/latest/";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [rates, setRates] = useState({});
  const [result, setResult] = useState(0);

  // Fetch rates whenever base currency changes
  useEffect(() => {
    fetch(API_URL + from)
      .then((res) => res.json())
      .then((data) => {
        setRates(data.rates);
      })
      .catch((err) => console.error(err));
  }, [from]);

  // Recalculate conversion
  useEffect(() => {
    if (rates[to]) {
      setResult((amount * rates[to]).toFixed(2));
    }
  }, [amount, to, rates]);

  return (
    <div className="app">
      <h1>Currency Converter</h1>

      <div className="card">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
        />

        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {Object.keys(rates).map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>

        <span className="swap">⇄</span>

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {Object.keys(rates).map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>

      <p className="result">
        {amount} {from} = <strong>{result}</strong> {to}
      </p>
    </div>
  );
}

export default App;

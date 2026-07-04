import "./App.css";
import { useState } from "react";
import { connectWallet } from "./utils/wallet";

function App() {
  const [wallet, setWallet] = useState(null);

  async function handleConnect() {
    const data = await connectWallet();
    if (data) {
      setWallet(data);
    }
  }

  return (
    <div className="container">

      <div className="swap-card">

        <h1>🚀 IOPN Swap</h1>

        {!wallet ? (
          <button onClick={handleConnect}>
            Connect Wallet
          </button>
        ) : (
          <>
            <div className="wallet-info">
              <p><b>Wallet</b></p>
              <p>{wallet.address}</p>

              <p><b>Balance</b></p>
              <p>{Number(wallet.balance).toFixed(4)} OPN</p>
            </div>

            <div className="token-box">
              <label>From</label>
              <input
                type="number"
                placeholder="0.0"
              />
            </div>

            <div className="arrow">
                ↓
            </div>

            <div className="token-box">
              <label>To</label>
              <input
                type="number"
                placeholder="0.0"
                disabled
              />
            </div>

            <button className="swap-btn">
              Swap
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default App;
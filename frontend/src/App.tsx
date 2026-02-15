import { useEffect, useState } from "react";
import { BrowserProvider, Contract } from "ethers";

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const ABI = [
  "function count() view returns(uint256)",
  "function increment()",
  "function decrement()"
];

export default function App() {
  const [count, setCount] = useState(0);
  const [contract, setContract] = useState<Contract | null>(null);

  // 🔹 Connect wallet + contract
  useEffect(() => {
    const init = async () => {
      if (!(window as any).ethereum) {
        alert("Install MetaMask first");
        return;
      }

      const provider = new BrowserProvider((window as any).ethereum);

      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();

      const counter = new Contract(CONTRACT_ADDRESS, ABI, signer);

      setContract(counter);

      // initial load
      const current = await counter.count();
      setCount(Number(current));

      // ✅ AUTO REFRESH LISTENER (magic part)
      counter.on("*", async () => {
        const updated = await counter.count();
        setCount(Number(updated));
      });
    };

    init();
  }, []);

  // 🔹 actions
  const increment = async () => {
    if (!contract) return;
    const tx = await contract.increment();
    await tx.wait();
  };

  const decrement = async () => {
    if (!contract) return;

    try {
      const tx = await contract.decrement();
      await tx.wait();
    } catch {
      alert("Cannot go below zero");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Counter DApp 🚀</h1>
      <h2>Count: {count}</h2>

      <button onClick={increment}>➕ Increment</button>
      <button onClick={decrement} style={{ marginLeft: 10 }}>
        ➖ Decrement
      </button>
    </div>
  );
}

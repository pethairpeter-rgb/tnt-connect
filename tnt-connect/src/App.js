import React, { useState, useEffect } from 'react';
import { Settings, Plus, ArrowDown, Wallet, Shield, Eye, EyeOff, AlertCircle, CheckCircle2, Bell, Sun, Moon, Sliders, Globe, Radio } from 'lucide-react';
import { ethers } from 'ethers';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [assets, setAssets] = useState([
    { symbol: 'TNT', name: 'TNT Token', balance: 150.50, address: '0x1234...' },
    { symbol: 'USDT', name: 'Tether USD', balance: 250.00, address: '0x55d3...' }
  ]);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [revealBalance, setRevealBalance] = useState(false);
  const [theme, setTheme] = useState('dark');

  // Simple Web3 Wallet Generator
  const createNewWallet = async (password) => {
    const wallet = ethers.Wallet.createRandom();
    const encryptedJson = await wallet.encrypt(password);
    localStorage.setItem('encryptedWallet', encryptedJson);
    localStorage.setItem('walletAddress', wallet.address);
    alert(`Wallet Created! Save your Mnemonic: ${wallet.mnemonic.phrase}`);
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-white text-black'} p-6`}>
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-xl font-bold">TNT Connect Pro</h1>
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}
        </button>
      </header>

      <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800">
        <p className="text-sm text-zinc-400">Total Portfolio</p>
        <h2 className="text-4xl font-bold my-4">
          {privacyMode && !revealBalance ? "••••••••" : "$5,400.00"}
        </h2>
        <div className="flex gap-4">
          <button className="flex-1 py-3 bg-cyan-500 rounded-xl font-bold">Send</button>
          <button className="flex-1 py-3 bg-zinc-800 rounded-xl font-bold">Receive</button>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-bold mb-4">Your Assets</h3>
        {assets.map((asset) => (
          <div key={asset.symbol} className="flex justify-between p-4 bg-zinc-900 rounded-2xl mb-3 border border-zinc-800">
            <div>
              <p className="font-bold">{asset.symbol}</p>
              <p className="text-xs text-zinc-500">{asset.address}</p>
            </div>
            <p className="font-bold">{asset.balance}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 border-t border-zinc-800">
        <button onClick={() => createNewWallet("mySecurePassword123")} className="w-full py-3 bg-emerald-600 rounded-xl font-bold">
          Initialize Real Web3 Wallet
        </button>
      </div>
    </div>
  );
}
"use client";

import React, { useState } from 'react';

interface StockProfitLossCalculatorProps {}

const StockProfitLossCalculator: React.FC<StockProfitLossCalculatorProps> = () => {
  const [investment, setInvestment] = useState({
    buyPrice: '',
    quantity: '',
    sellPrice: ''
  });
  
  const [results, setResults] = useState({
    investmentAmount: 0,
    currentValue: 0,
    profitLoss: 0,
    profitLossPercentage: 0
  });

  const handleBuyPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInvestment({
      ...investment,
      buyPrice: e.target.value
    });
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInvestment({
      ...investment,
      quantity: e.target.value
    });
  };

  const handleSellPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInvestment({
      ...investment,
      sellPrice: e.target.value
    });
  };

  const calculateProfitLoss = () => {
    const buyPrice = parseFloat(investment.buyPrice) || 0;
    const quantity = parseFloat(investment.quantity) || 0;
    const sellPrice = parseFloat(investment.sellPrice) || 0;
    
    const investmentAmount = buyPrice * quantity;
    const currentValue = sellPrice * quantity;
    const profitLoss = currentValue - investmentAmount;
    const profitLossPercentage = investmentAmount > 0 ? (profitLoss / investmentAmount) * 100 : 0;
    
    setResults({
      investmentAmount,
      currentValue,
      profitLoss,
      profitLossPercentage
    });
  };

  const clearFields = () => {
    setInvestment({
      buyPrice: '',
      quantity: '',
      sellPrice: ''
    });
    
    setResults({
      investmentAmount: 0,
      currentValue: 0,
      profitLoss: 0,
      profitLossPercentage: 0
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Stock Profit/Loss Calculator</h1>
      <hr className="my-4" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Investment Details */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Investment Details</h2>
          <hr className="mb-4" />
          
          <div className="mb-4">
            <label className="block mb-2">Buy Price (₹)</label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={investment.buyPrice}
              onChange={handleBuyPriceChange}
              className="w-full border rounded-md p-2"
              placeholder="Enter buy price"
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2">Quantity</label>
            <input
              type="number"
              min="1"
              value={investment.quantity}
              onChange={handleQuantityChange}
              className="w-full border rounded-md p-2"
              placeholder="Enter quantity"
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2">Sell Price (₹)</label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={investment.sellPrice}
              onChange={handleSellPriceChange}
              className="w-full border rounded-md p-2"
              placeholder="Enter sell price"
            />
          </div>
        </div>
        
        {/* Results Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Results</h2>
          <hr className="mb-4" />
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span>Investment Amount:</span>
                <span className="font-bold">₹{results.investmentAmount.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center mb-2">
                <span>Current Value:</span>
                <span className="font-bold">₹{results.currentValue.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center mb-2">
                <span>Profit/Loss:</span>
                <span className={`font-bold ${results.profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{results.profitLoss.toFixed(2)}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>Profit/Loss %:</span>
                <span className={`font-bold ${results.profitLossPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {results.profitLossPercentage.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex gap-4 mt-8">
        <button 
          onClick={clearFields} 
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded"
        >
          Clear Fields
        </button>
        <button 
          onClick={calculateProfitLoss} 
          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
        >
          Calculate Profit/Loss
        </button>
      </div>
      
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Stock Profit/Loss Calculator</h2>
        <p>
          The Stock Profit/Loss Calculator helps investors determine the profit or loss on their stock investments
          based on the buy price, quantity, and sell price. This tool is essential for evaluating investment performance
          and making informed decisions.
        </p>
      </div>
    </div>
  );
};

export default StockProfitLossCalculator;

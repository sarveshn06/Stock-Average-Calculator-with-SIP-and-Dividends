import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';

const StockAverageCalculator: React.FC = () => {
  const [firstPurchase, setFirstPurchase] = useState({
    units: 0,
    price: 0
  });
  
  const [secondPurchase, setSecondPurchase] = useState({
    units: 0,
    price: 0
  });
  
  const [results, setResults] = useState({
    firstInvestment: 0,
    secondInvestment: 0,
    totalUnits: 0,
    averagePrice: 0,
    totalAmount: 0
  });

  // Calculate investments whenever inputs change
  useEffect(() => {
    const firstInvestment = firstPurchase.units * firstPurchase.price;
    const secondInvestment = secondPurchase.units * secondPurchase.price;
    
    setResults({
      ...results,
      firstInvestment,
      secondInvestment
    });
  }, [firstPurchase, secondPurchase]);

  const handleFirstUnitsChange = (value: string) => {
    setFirstPurchase({
      ...firstPurchase,
      units: parseFloat(value) || 0
    });
  };

  const handleFirstPriceChange = (value: string) => {
    setFirstPurchase({
      ...firstPurchase,
      price: parseFloat(value) || 0
    });
  };

  const handleSecondUnitsChange = (value: string) => {
    setSecondPurchase({
      ...secondPurchase,
      units: parseFloat(value) || 0
    });
  };

  const handleSecondPriceChange = (value: string) => {
    setSecondPurchase({
      ...secondPurchase,
      price: parseFloat(value) || 0
    });
  };

  const calculateAverage = () => {
    const totalUnits = firstPurchase.units + secondPurchase.units;
    const totalInvestment = (firstPurchase.units * firstPurchase.price) + (secondPurchase.units * secondPurchase.price);
    const averagePrice = totalUnits > 0 ? totalInvestment / totalUnits : 0;
    
    setResults({
      firstInvestment: firstPurchase.units * firstPurchase.price,
      secondInvestment: secondPurchase.units * secondPurchase.price,
      totalUnits,
      averagePrice,
      totalAmount: totalInvestment
    });
  };

  const clearFields = () => {
    setFirstPurchase({
      units: 0,
      price: 0
    });
    
    setSecondPurchase({
      units: 0,
      price: 0
    });
    
    setResults({
      firstInvestment: 0,
      secondInvestment: 0,
      totalUnits: 0,
      averagePrice: 0,
      totalAmount: 0
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-gray-800">Stock market average calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="border-t border-b py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* First Purchase Section */}
            <div>
              <h2 className="text-xl font-semibold mb-4">First Purchase</h2>
              <div className="border-t pt-4">
                <div className="mb-4">
                  <Label htmlFor="first-units" className="block mb-2">Units</Label>
                  <Input
                    id="first-units"
                    type="number"
                    min="1"
                    value={firstPurchase.units || ''}
                    onChange={(e) => handleFirstUnitsChange(e.target.value)}
                    className="w-full"
                  />
                </div>
                
                <div className="mb-4">
                  <Label htmlFor="first-price" className="block mb-2">Price per share</Label>
                  <Input
                    id="first-price"
                    type="number"
                    min="1"
                    step="0.01"
                    value={firstPurchase.price || ''}
                    onChange={(e) => handleFirstPriceChange(e.target.value)}
                    className="w-full"
                  />
                </div>
                
                <div className="mt-8 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-green-600">The amount invested in the 1st purchase:</span>
                    <span className="text-xl font-bold text-green-600">{results.firstInvestment}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Second Purchase Section */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Second Purchase</h2>
              <div className="border-t pt-4">
                <div className="mb-4">
                  <Label htmlFor="second-units" className="block mb-2">Units</Label>
                  <Input
                    id="second-units"
                    type="number"
                    min="1"
                    value={secondPurchase.units || ''}
                    onChange={(e) => handleSecondUnitsChange(e.target.value)}
                    className="w-full"
                  />
                </div>
                
                <div className="mb-4">
                  <Label htmlFor="second-price" className="block mb-2">Price per share</Label>
                  <Input
                    id="second-price"
                    type="number"
                    min="1"
                    step="0.01"
                    value={secondPurchase.price || ''}
                    onChange={(e) => handleSecondPriceChange(e.target.value)}
                    className="w-full"
                  />
                </div>
                
                <div className="mt-8 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-green-600">The amount invested in the 2nd purchase:</span>
                    <span className="text-xl font-bold text-green-600">{results.secondInvestment}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Section */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium">Total units</span>
            <span className="text-xl font-bold">{results.totalUnits}</span>
          </div>
          
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-green-600">Average Price</span>
            <span className="text-xl font-bold">{results.averagePrice.toFixed(2)}</span>
          </div>
          
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium">Total Amount</span>
            <span className="text-xl font-bold">{results.totalAmount}</span>
          </div>
          
          <div className="flex gap-4 mt-8">
            <Button 
              onClick={clearFields} 
              className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white"
            >
              Clear Fields
            </Button>
            <Button 
              onClick={calculateAverage} 
              className="flex-1 bg-green-500 hover:bg-green-600 text-white"
            >
              Calculate Average
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StockAverageCalculator;

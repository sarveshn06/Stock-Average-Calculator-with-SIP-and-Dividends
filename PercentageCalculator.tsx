"use client";

import React, { useState } from 'react';

interface PercentageCalculatorProps {}

const PercentageCalculator: React.FC<PercentageCalculatorProps> = () => {
  const [values, setValues] = useState({
    value1: '',
    value2: '',
    percentageOf: '',
    percentage: '',
    baseValue: '',
    increaseValue: '',
    decreaseValue: ''
  });
  
  const [results, setResults] = useState({
    percentageResult: 0,
    percentageOfResult: 0,
    percentageIncreaseResult: 0,
    percentageDecreaseResult: 0
  });

  const handleInputChange = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({
      ...values,
      [field]: e.target.value
    });
  };

  const calculatePercentage = () => {
    // Calculate X% of Y
    const percentageOfResult = (parseFloat(values.percentageOf) / 100) * parseFloat(values.value1) || 0;
    
    // Calculate X is what % of Y
    const percentageResult = (parseFloat(values.value1) / parseFloat(values.value2)) * 100 || 0;
    
    // Calculate % increase
    const baseValue = parseFloat(values.baseValue) || 0;
    const increaseValue = parseFloat(values.increaseValue) || 0;
    const percentageIncreaseResult = baseValue > 0 ? ((increaseValue - baseValue) / baseValue) * 100 : 0;
    
    // Calculate % decrease
    const decreaseValue = parseFloat(values.decreaseValue) || 0;
    const percentageDecreaseResult = baseValue > 0 ? ((baseValue - decreaseValue) / baseValue) * 100 : 0;
    
    setResults({
      percentageResult,
      percentageOfResult,
      percentageIncreaseResult,
      percentageDecreaseResult
    });
  };

  const clearFields = () => {
    setValues({
      value1: '',
      value2: '',
      percentageOf: '',
      percentage: '',
      baseValue: '',
      increaseValue: '',
      decreaseValue: ''
    });
    
    setResults({
      percentageResult: 0,
      percentageOfResult: 0,
      percentageIncreaseResult: 0,
      percentageDecreaseResult: 0
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Percentage Calculator</h1>
      <hr className="my-4" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div>
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Calculate X% of Y</h2>
            <hr className="mb-4" />
            
            <div className="flex items-center gap-2 mb-4">
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.percentageOf}
                onChange={(e) => handleInputChange('percentageOf', e)}
                className="w-20 border rounded-md p-2"
                placeholder="X"
              />
              <span>% of</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.value1}
                onChange={(e) => handleInputChange('value1', e)}
                className="w-32 border rounded-md p-2"
                placeholder="Y"
              />
              <span>=</span>
              <span className="font-bold">{results.percentageOfResult.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Calculate X is what % of Y</h2>
            <hr className="mb-4" />
            
            <div className="flex items-center gap-2 mb-4">
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.value1}
                onChange={(e) => handleInputChange('value1', e)}
                className="w-32 border rounded-md p-2"
                placeholder="X"
              />
              <span>is what % of</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.value2}
                onChange={(e) => handleInputChange('value2', e)}
                className="w-32 border rounded-md p-2"
                placeholder="Y"
              />
              <span>=</span>
              <span className="font-bold">{results.percentageResult.toFixed(2)}%</span>
            </div>
          </div>
        </div>
        
        {/* Right Column */}
        <div>
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Calculate % Increase</h2>
            <hr className="mb-4" />
            
            <div className="mb-4">
              <label className="block mb-2">From (Original Value)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.baseValue}
                onChange={(e) => handleInputChange('baseValue', e)}
                className="w-full border rounded-md p-2"
                placeholder="Enter original value"
              />
            </div>
            
            <div className="mb-4">
              <label className="block mb-2">To (New Value)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.increaseValue}
                onChange={(e) => handleInputChange('increaseValue', e)}
                className="w-full border rounded-md p-2"
                placeholder="Enter new value"
              />
            </div>
            
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span>Percentage Increase:</span>
                <span className={`font-bold ${results.percentageIncreaseResult >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {results.percentageIncreaseResult.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Calculate % Decrease</h2>
            <hr className="mb-4" />
            
            <div className="mb-4">
              <label className="block mb-2">From (Original Value)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.baseValue}
                onChange={(e) => handleInputChange('baseValue', e)}
                className="w-full border rounded-md p-2"
                placeholder="Enter original value"
              />
            </div>
            
            <div className="mb-4">
              <label className="block mb-2">To (New Value)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={values.decreaseValue}
                onChange={(e) => handleInputChange('decreaseValue', e)}
                className="w-full border rounded-md p-2"
                placeholder="Enter new value"
              />
            </div>
            
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span>Percentage Decrease:</span>
                <span className={`font-bold ${results.percentageDecreaseResult >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {results.percentageDecreaseResult.toFixed(2)}%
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
          onClick={calculatePercentage} 
          className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded"
        >
          Calculate Percentages
        </button>
      </div>
      
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Percentage Calculator</h2>
        <p>
          The Percentage Calculator helps you perform various percentage calculations including finding a percentage of a number,
          determining what percentage one number is of another, and calculating percentage increases and decreases.
        </p>
      </div>
    </div>
  );
};

export default PercentageCalculator;

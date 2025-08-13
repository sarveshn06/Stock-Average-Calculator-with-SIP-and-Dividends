import React, { useState } from 'react';
import { calculateDividend, DividendResult } from '../lib/calculators';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';

const DividendCalculator: React.FC = () => {
  const [investment, setInvestment] = useState<number>(10000);
  const [dividendPercentage, setDividendPercentage] = useState<number>(5);
  const [years, setYears] = useState<number>(10);
  const [reinvest, setReinvest] = useState<boolean>(false);
  const [result, setResult] = useState<DividendResult | null>(null);

  const handleInvestmentChange = (value: string) => {
    setInvestment(parseFloat(value) || 0);
  };

  const handleDividendPercentageChange = (value: number[]) => {
    setDividendPercentage(value[0]);
  };

  const handleYearsChange = (value: number[]) => {
    setYears(value[0]);
  };

  const handleReinvestChange = (checked: boolean) => {
    setReinvest(checked);
  };

  const calculateResult = () => {
    const result = calculateDividend(investment, dividendPercentage, years, reinvest);
    setResult(result);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Dividend Calculator</CardTitle>
        <CardDescription>
          Calculate dividend returns based on investment and percentage
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="investment">Initial Investment</Label>
            <Input
              id="investment"
              type="number"
              min="1"
              value={investment || ''}
              onChange={(e) => handleInvestmentChange(e.target.value)}
              placeholder="Initial investment amount"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="dividend-percentage">Annual Dividend (%)</Label>
              <span className="text-sm font-medium">{dividendPercentage}%</span>
            </div>
            <Slider
              id="dividend-percentage"
              min={0.5}
              max={15}
              step={0.5}
              value={[dividendPercentage]}
              onValueChange={handleDividendPercentageChange}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="years">Investment Period (Years)</Label>
              <span className="text-sm font-medium">{years} years</span>
            </div>
            <Slider
              id="years"
              min={1}
              max={30}
              step={1}
              value={[years]}
              onValueChange={handleYearsChange}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="reinvest"
              checked={reinvest}
              onCheckedChange={handleReinvestChange}
            />
            <Label htmlFor="reinvest">Reinvest Dividends</Label>
          </div>

          {result && (
            <div className="mt-6 p-4 bg-muted rounded-md space-y-2">
              <div className="flex justify-between">
                <p>Initial Investment:</p>
                <p className="font-medium">{formatCurrency(investment)}</p>
              </div>
              <div className="flex justify-between">
                <p>Total Dividends:</p>
                <p className="font-medium text-green-600">{formatCurrency(result.totalDividends)}</p>
              </div>
              <div className="flex justify-between">
                <p>Final Value:</p>
                <p className="font-medium text-primary">{formatCurrency(result.finalValue)}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={calculateResult} className="w-full">Calculate Dividends</Button>
      </CardFooter>
    </Card>
  );
};

export default DividendCalculator;

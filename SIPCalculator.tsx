import React, { useState } from 'react';
import { calculateSIP, SIPResult } from '../lib/calculators';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Slider } from './ui/slider';

const SIPCalculator: React.FC = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(1000);
  const [annualInterestRate, setAnnualInterestRate] = useState<number>(12);
  const [years, setYears] = useState<number>(5);
  const [result, setResult] = useState<SIPResult | null>(null);

  const handleMonthlyInvestmentChange = (value: string) => {
    setMonthlyInvestment(parseFloat(value) || 0);
  };

  const handleAnnualInterestRateChange = (value: number[]) => {
    setAnnualInterestRate(value[0]);
  };

  const handleYearsChange = (value: number[]) => {
    setYears(value[0]);
  };

  const calculateResult = () => {
    const result = calculateSIP(monthlyInvestment, annualInterestRate, years);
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
        <CardTitle>SIP Calculator</CardTitle>
        <CardDescription>
          Calculate returns on your Systematic Investment Plan
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="monthly-investment">Monthly Investment</Label>
            <Input
              id="monthly-investment"
              type="number"
              min="1"
              value={monthlyInvestment || ''}
              onChange={(e) => handleMonthlyInvestmentChange(e.target.value)}
              placeholder="Monthly investment amount"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="interest-rate">Annual Interest Rate (%)</Label>
              <span className="text-sm font-medium">{annualInterestRate}%</span>
            </div>
            <Slider
              id="interest-rate"
              min={1}
              max={30}
              step={0.5}
              value={[annualInterestRate]}
              onValueChange={handleAnnualInterestRateChange}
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

          {result && (
            <div className="mt-6 p-4 bg-muted rounded-md space-y-2">
              <div className="flex justify-between">
                <p>Total Investment:</p>
                <p className="font-medium">{formatCurrency(result.totalInvestment)}</p>
              </div>
              <div className="flex justify-between">
                <p>Expected Returns:</p>
                <p className="font-medium text-green-600">{formatCurrency(result.expectedReturns)}</p>
              </div>
              <div className="flex justify-between">
                <p>Maturity Value:</p>
                <p className="font-medium text-primary">{formatCurrency(result.maturityValue)}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={calculateResult} className="w-full">Calculate Returns</Button>
      </CardFooter>
    </Card>
  );
};

export default SIPCalculator;

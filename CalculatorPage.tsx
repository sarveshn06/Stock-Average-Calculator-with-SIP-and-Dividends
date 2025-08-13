"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import Layout from './Layout';
import StockAverageCalculator from './calculators/StockAverageCalculator';
import StockProfitLossCalculator from './calculators/StockProfitLossCalculator';
import SIPCalculator from './calculators/SIPCalculator';
import PercentageCalculator from './calculators/PercentageCalculator';

export default function CalculatorPageClient() {
  const params = useParams();
  const id = params.id as string;
  
  const renderCalculator = () => {
    switch(id) {
      case 'stock-average':
        return <StockAverageCalculator />;
      case 'stock-profit-loss':
        return <StockProfitLossCalculator />;
      case 'sip':
        return <SIPCalculator />;
      case 'percentage':
        return <PercentageCalculator />;
      default:
        return <StockAverageCalculator />;
    }
  };
  
  return (
    <Layout>
      {renderCalculator()}
    </Layout>
  );
}


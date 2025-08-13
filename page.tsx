"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import Layout from '../../../components/Layout';
import StockAverageCalculator from '../../../components/calculators/StockAverageCalculator';
import StockProfitLossCalculator from '../../../components/calculators/StockProfitLossCalculator';
import SIPCalculator from '../../../components/calculators/SIPCalculator';
import PercentageCalculator from '../../../components/calculators/PercentageCalculator';

export default function CalculatorPage() {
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

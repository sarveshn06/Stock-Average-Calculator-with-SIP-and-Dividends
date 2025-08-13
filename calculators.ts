/**
 * Stock Calculator Library
 * Contains utility functions for stock average, SIP, and dividend calculations
 */

/**
 * Calculate the average price of stocks after multiple purchases
 * @param purchases - Array of purchase objects with quantity and price
 * @returns The average price per share
 */
export interface StockPurchase {
  quantity: number;
  price: number;
}

export const calculateStockAverage = (purchases: StockPurchase[]): number => {
  if (purchases.length === 0) return 0;
  
  let totalShares = 0;
  let totalInvestment = 0;
  
  purchases.forEach(purchase => {
    totalShares += purchase.quantity;
    totalInvestment += purchase.quantity * purchase.price;
  });
  
  return totalShares > 0 ? totalInvestment / totalShares : 0;
};

/**
 * Calculate SIP (Systematic Investment Plan) returns
 * @param monthlyInvestment - Monthly investment amount
 * @param annualInterestRate - Annual interest rate (in percentage)
 * @param years - Investment duration in years
 * @returns Object containing total investment, expected returns, and maturity value
 */
export interface SIPResult {
  totalInvestment: number;
  expectedReturns: number;
  maturityValue: number;
}

export const calculateSIP = (
  monthlyInvestment: number,
  annualInterestRate: number,
  years: number
): SIPResult => {
  // Convert annual interest rate to monthly
  const monthlyRate = annualInterestRate / 12 / 100;
  const totalMonths = years * 12;
  
  // Calculate maturity value using SIP formula
  // M = P × ((1 + r)^n - 1) / r × (1 + r)
  // Where M is maturity value, P is monthly investment, r is monthly interest rate, n is number of months
  
  const maturityValue = monthlyInvestment * 
    ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * 
    (1 + monthlyRate);
  
  const totalInvestment = monthlyInvestment * totalMonths;
  const expectedReturns = maturityValue - totalInvestment;
  
  return {
    totalInvestment,
    expectedReturns,
    maturityValue
  };
};

/**
 * Calculate dividend returns based on investment and dividend percentage
 * @param investment - Total investment amount
 * @param dividendPercentage - Annual dividend percentage
 * @param years - Investment duration in years
 * @param reinvest - Whether dividends are reinvested
 * @returns Object containing total dividends and final investment value
 */
export interface DividendResult {
  totalDividends: number;
  finalValue: number;
}

export const calculateDividend = (
  investment: number,
  dividendPercentage: number,
  years: number,
  reinvest: boolean = false
): DividendResult => {
  let currentInvestment = investment;
  let totalDividends = 0;
  
  for (let year = 1; year <= years; year++) {
    const yearlyDividend = currentInvestment * (dividendPercentage / 100);
    totalDividends += yearlyDividend;
    
    if (reinvest) {
      currentInvestment += yearlyDividend;
    }
  }
  
  return {
    totalDividends,
    finalValue: reinvest ? currentInvestment : investment
  };
};

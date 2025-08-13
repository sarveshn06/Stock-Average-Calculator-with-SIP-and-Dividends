/**
 * Calculate lumpsum investment returns
 * @param initialInvestment - Initial investment amount
 * @param annualInterestRate - Annual interest rate (in percentage)
 * @param years - Investment duration in years
 * @returns Object containing initial investment, expected returns, and maturity value
 */
export interface LumpsumResult {
  initialInvestment: number;
  expectedReturns: number;
  maturityValue: number;
}

export const calculateLumpsum = (
  initialInvestment: number,
  annualInterestRate: number,
  years: number
): LumpsumResult => {
  // Calculate maturity value using compound interest formula
  // A = P(1 + r)^t
  // Where A is maturity value, P is principal (initial investment), r is annual interest rate, t is time in years
  
  const rate = annualInterestRate / 100;
  const maturityValue = initialInvestment * Math.pow(1 + rate, years);
  const expectedReturns = maturityValue - initialInvestment;
  
  return {
    initialInvestment,
    expectedReturns,
    maturityValue
  };
};

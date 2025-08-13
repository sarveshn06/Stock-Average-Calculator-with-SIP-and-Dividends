/**
 * Test suite for calculator functions
 * This file contains tests to validate the accuracy of our calculator functions
 */

import { 
  calculateStockAverage, 
  calculateSIP, 
  calculateDividend, 
  StockPurchase 
} from '../lib/calculators';

// Test Stock Average Calculator
console.log('Testing Stock Average Calculator...');

// Test case 1: Basic average calculation
const testCase1: StockPurchase[] = [
  { quantity: 10, price: 100 },
  { quantity: 5, price: 120 }
];
const expectedAvg1 = (10 * 100 + 5 * 120) / (10 + 5);
const actualAvg1 = calculateStockAverage(testCase1);
console.log(`Test 1: ${Math.abs(actualAvg1 - expectedAvg1) < 0.001 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected: ${expectedAvg1.toFixed(2)}, Actual: ${actualAvg1.toFixed(2)}`);

// Test case 2: Empty array
const testCase2: StockPurchase[] = [];
const expectedAvg2 = 0;
const actualAvg2 = calculateStockAverage(testCase2);
console.log(`Test 2: ${actualAvg2 === expectedAvg2 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected: ${expectedAvg2}, Actual: ${actualAvg2}`);

// Test case 3: Multiple purchases
const testCase3: StockPurchase[] = [
  { quantity: 10, price: 100 },
  { quantity: 15, price: 90 },
  { quantity: 5, price: 110 }
];
const expectedAvg3 = (10 * 100 + 15 * 90 + 5 * 110) / (10 + 15 + 5);
const actualAvg3 = calculateStockAverage(testCase3);
console.log(`Test 3: ${Math.abs(actualAvg3 - expectedAvg3) < 0.001 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected: ${expectedAvg3.toFixed(2)}, Actual: ${actualAvg3.toFixed(2)}`);

// Test SIP Calculator
console.log('\nTesting SIP Calculator...');

// Test case 1: Basic SIP calculation
const sipTest1 = calculateSIP(1000, 12, 5);
// Manual calculation for verification
const monthlyRate1 = 12 / 12 / 100; // 1% monthly
const totalMonths1 = 5 * 12; // 60 months
const expectedMaturity1 = 1000 * ((Math.pow(1 + monthlyRate1, totalMonths1) - 1) / monthlyRate1) * (1 + monthlyRate1);
const expectedInvestment1 = 1000 * totalMonths1;
const expectedReturns1 = expectedMaturity1 - expectedInvestment1;

console.log(`Test 1: ${Math.abs(sipTest1.maturityValue - expectedMaturity1) < 1 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected Maturity: ${expectedMaturity1.toFixed(2)}, Actual: ${sipTest1.maturityValue.toFixed(2)}`);
console.log(`Expected Investment: ${expectedInvestment1}, Actual: ${sipTest1.totalInvestment}`);
console.log(`Expected Returns: ${expectedReturns1.toFixed(2)}, Actual: ${sipTest1.expectedReturns.toFixed(2)}`);

// Test case 2: Higher interest rate
const sipTest2 = calculateSIP(1000, 15, 10);
const monthlyRate2 = 15 / 12 / 100; // 1.25% monthly
const totalMonths2 = 10 * 12; // 120 months
const expectedMaturity2 = 1000 * ((Math.pow(1 + monthlyRate2, totalMonths2) - 1) / monthlyRate2) * (1 + monthlyRate2);
const expectedInvestment2 = 1000 * totalMonths2;
const expectedReturns2 = expectedMaturity2 - expectedInvestment2;

console.log(`Test 2: ${Math.abs(sipTest2.maturityValue - expectedMaturity2) < 1 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected Maturity: ${expectedMaturity2.toFixed(2)}, Actual: ${sipTest2.maturityValue.toFixed(2)}`);

// Test Dividend Calculator
console.log('\nTesting Dividend Calculator...');

// Test case 1: Without reinvestment
const divTest1 = calculateDividend(10000, 5, 10, false);
const expectedDividends1 = 10000 * 0.05 * 10; // 5% for 10 years
const expectedFinalValue1 = 10000; // Original investment (no reinvestment)

console.log(`Test 1: ${Math.abs(divTest1.totalDividends - expectedDividends1) < 0.001 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected Dividends: ${expectedDividends1}, Actual: ${divTest1.totalDividends}`);
console.log(`Expected Final Value: ${expectedFinalValue1}, Actual: ${divTest1.finalValue}`);

// Test case 2: With reinvestment
const divTest2 = calculateDividend(10000, 5, 10, true);
let investment = 10000;
let totalDividends = 0;
for (let i = 0; i < 10; i++) {
  const yearlyDividend = investment * 0.05;
  totalDividends += yearlyDividend;
  investment += yearlyDividend;
}
const expectedDividends2 = totalDividends;
const expectedFinalValue2 = investment;

console.log(`Test 2: ${Math.abs(divTest2.totalDividends - expectedDividends2) < 0.001 ? 'PASSED' : 'FAILED'}`);
console.log(`Expected Dividends: ${expectedDividends2.toFixed(2)}, Actual: ${divTest2.totalDividends.toFixed(2)}`);
console.log(`Expected Final Value: ${expectedFinalValue2.toFixed(2)}, Actual: ${divTest2.finalValue.toFixed(2)}`);

console.log('\nAll tests completed.');

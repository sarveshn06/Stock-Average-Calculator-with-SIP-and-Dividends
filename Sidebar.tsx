"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarItem {
  id: string;
  name: string;
  icon: string;
  isNew?: boolean;
}

const calculators: SidebarItem[] = [
  { id: 'stock-average', name: 'Stock Average Calculator', icon: '📊' },
  { id: 'stock-profit-loss', name: 'Stock Profit/Loss Calculator', icon: '📈' },
  { id: 'sip', name: 'SIP Calculator', icon: '💰' },
  { id: 'percentage', name: 'Percentage Calculator', icon: '📏' },
  { id: 'emi', name: 'EMI Calculator', icon: '🏦' },
  { id: 'cagr', name: 'CAGR calculator', icon: '📉' },
  { id: 'swp', name: 'SWP Calculator', icon: '💸' },
  { id: 'stock-split', name: 'Stock Split Calculator', icon: '✂️' },
  { id: 'rule-of-72', name: 'Rule of 72 Calculator', icon: '🔢' },
  { id: 'dividend-details', name: 'Dividend Details 2023 - 2025', icon: '💵', isNew: true },
  { id: 'bonus-buyback', name: 'Bonus & Buyback Details', icon: '🔍' },
  { id: 'face-value', name: 'Face value split & Demerger', icon: '🔀' },
  { id: 'tax', name: 'Tax Calculator', icon: '📝', isNew: true },
];

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  
  return (
    <div className="bg-white w-64 min-h-screen shadow-md">
      <div className="p-4 border-b">
        <div className="flex items-center">
          <span className="text-2xl font-bold">📱 STOCK-CALC</span>
          <div className="ml-auto">
            <div className="w-10 h-6 bg-gray-200 rounded-full p-1 flex items-center">
              <div className="w-4 h-4 bg-white rounded-full shadow-md transform translate-x-0"></div>
            </div>
          </div>
        </div>
      </div>
      
      <nav className="mt-2">
        <ul>
          {calculators.map((calc) => (
            <li key={calc.id}>
              <Link 
                href={`/calculator/${calc.id}`}
                className={`flex items-center px-4 py-3 text-gray-700 hover:bg-blue-100 ${
                  pathname === `/calculator/${calc.id}` ? 'bg-blue-100' : ''
                }`}
              >
                <span className="mr-3">{calc.icon}</span>
                <span>{calc.name}</span>
                {calc.isNew && (
                  <span className="ml-auto bg-green-500 text-white text-xs px-2 py-0.5 rounded">
                    New
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;

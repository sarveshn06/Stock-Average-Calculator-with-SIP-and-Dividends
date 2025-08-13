"use client";

import React, { ReactNode } from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6">
        <main className="bg-white rounded-lg shadow-md p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

import CalculatorTabs from './components/CalculatorTabs';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Stock Calculator</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Calculate stock averages, SIP returns, and dividend yields with our easy-to-use tools
          </p>
        </header>
        
        <main>
          <CalculatorTabs />
        </main>
        
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Stock Calculator. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

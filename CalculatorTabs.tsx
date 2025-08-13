import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import StockAverageCalculator from './StockAverageCalculator';
import SIPCalculator from './SIPCalculator';
import DividendCalculator from './DividendCalculator';
import LumpsumCalculator from './LumpsumCalculator';

const CalculatorTabs = () => {
  return (
    <Tabs defaultValue="stock-average" className="w-full max-w-4xl mx-auto">
      <TabsList className="grid grid-cols-4 mb-8">
        <TabsTrigger value="stock-average">Stock Average</TabsTrigger>
        <TabsTrigger value="sip">SIP Calculator</TabsTrigger>
        <TabsTrigger value="lumpsum">Lumpsum Calculator</TabsTrigger>
        <TabsTrigger value="dividend">Dividend Calculator</TabsTrigger>
      </TabsList>
      <TabsContent value="stock-average">
        <StockAverageCalculator />
      </TabsContent>
      <TabsContent value="sip">
        <SIPCalculator />
      </TabsContent>
      <TabsContent value="lumpsum">
        <LumpsumCalculator />
      </TabsContent>
      <TabsContent value="dividend">
        <DividendCalculator />
      </TabsContent>
    </Tabs>
  );
};

export default CalculatorTabs;

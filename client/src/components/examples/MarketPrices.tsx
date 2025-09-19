import MarketPrices from '../MarketPrices';

export default function MarketPricesExample() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <MarketPrices language="en" />
      </div>
    </div>
  );
}
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Minus, MapPin, Clock, IndianRupee } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CommodityPrice {
  name: string;
  hindiName?: string;
  currentPrice: number;
  previousPrice: number;
  unit: string;
  market: string;
  lastUpdated: Date;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

interface MarketPricesProps {
  language?: string;
}

export default function MarketPrices({ language = "en" }: MarketPricesProps) {
  const [activeTab, setActiveTab] = useState("current");

  //todo: remove mock functionality
  const commodities: CommodityPrice[] = [
    {
      name: "Wheat",
      hindiName: "गेहूं",
      currentPrice: 2150,
      previousPrice: 2100,
      unit: "quintal",
      market: "Ludhiana Mandi",
      lastUpdated: new Date(Date.now() - 30 * 60 * 1000),
      trend: "up",
      changePercent: 2.4
    },
    {
      name: "Rice",
      hindiName: "चावल",
      currentPrice: 3200,
      previousPrice: 3250,
      unit: "quintal",
      market: "Amritsar Mandi",
      lastUpdated: new Date(Date.now() - 45 * 60 * 1000),
      trend: "down",
      changePercent: -1.5
    },
    {
      name: "Sugarcane",
      hindiName: "गन्ना",
      currentPrice: 320,
      previousPrice: 320,
      unit: "quintal",
      market: "Jalandhar Mandi",
      lastUpdated: new Date(Date.now() - 60 * 60 * 1000),
      trend: "stable",
      changePercent: 0
    },
    {
      name: "Cotton",
      hindiName: "कपास",
      currentPrice: 5800,
      previousPrice: 5600,
      unit: "quintal",
      market: "Bathinda Mandi",
      lastUpdated: new Date(Date.now() - 90 * 60 * 1000),
      trend: "up",
      changePercent: 3.6
    },
    {
      name: "Corn",
      hindiName: "मक्का",
      currentPrice: 1850,
      previousPrice: 1900,
      unit: "quintal",
      market: "Patiala Mandi",
      lastUpdated: new Date(Date.now() - 120 * 60 * 1000),
      trend: "down",
      changePercent: -2.6
    },
    {
      name: "Onion",
      hindiName: "प्याज",
      currentPrice: 2200,
      previousPrice: 2000,
      unit: "quintal",
      market: "Chandigarh Mandi",
      lastUpdated: new Date(Date.now() - 150 * 60 * 1000),
      trend: "up",
      changePercent: 10.0
    }
  ];

  const getTrendIcon = (trend: string, changePercent: number) => {
    const iconClass = "w-4 h-4";
    if (trend === 'up') {
      return <TrendingUp className={`${iconClass} text-agricultural-green`} />;
    } else if (trend === 'down') {
      return <TrendingDown className={`${iconClass} text-red-500`} />;
    }
    return <Minus className={`${iconClass} text-gray-500`} />;
  };

  const getTrendBadgeStyle = (trend: string) => {
    switch (trend) {
      case 'up': return 'bg-green-50 text-green-700 border-green-200';
      case 'down': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / (1000 * 60));
    if (minutes < 60) {
      return language === 'hi' ? `${minutes} मिनट पहले` : `${minutes} min ago`;
    } else {
      const hours = Math.floor(minutes / 60);
      return language === 'hi' ? `${hours} घंटे पहले` : `${hours} hr ago`;
    }
  };

  const handleViewHistory = (commodity: string) => {
    console.log('View price history for:', commodity);
  };

  const handleSetPriceAlert = (commodity: string) => {
    console.log('Set price alert for:', commodity);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary">
          {language === 'hi' ? 'बाजार भाव' : 'Market Prices'}
        </h2>
        <p className="text-muted-foreground">
          {language === 'hi'
            ? 'स्थानीय मंडी के वर्तमान भाव और रुझान'
            : 'Current rates and trends from local mandis'
          }
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="current">
            {language === 'hi' ? 'वर्तमान भाव' : 'Current Prices'}
          </TabsTrigger>
          <TabsTrigger value="trending">
            {language === 'hi' ? 'ट्रेंडिंग' : 'Trending'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          {/* Price Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commodities.map((commodity, index) => (
              <Card key={index} className="p-4 hover-elevate">
                <div className="space-y-3">
                  {/* Header with commodity name and trend */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {language === 'hi' ? commodity.hindiName : commodity.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {language === 'hi' && commodity.name !== commodity.hindiName ? commodity.name : ''}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {getTrendIcon(commodity.trend, commodity.changePercent)}
                      <Badge variant="outline" className={getTrendBadgeStyle(commodity.trend)}>
                        {Math.abs(commodity.changePercent)}%
                      </Badge>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <IndianRupee className="w-5 h-5 text-muted-foreground" />
                      <span className="text-2xl font-bold text-foreground">
                        {commodity.currentPrice.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground">/{commodity.unit}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {language === 'hi' ? 'पिछला भाव: ₹' : 'Previous: ₹'}
                      {commodity.previousPrice.toLocaleString()}
                    </div>
                  </div>

                  {/* Market and Time */}
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{commodity.market}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimeAgo(commodity.lastUpdated)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={() => handleViewHistory(commodity.name)}
                      data-testid={`button-history-${commodity.name.toLowerCase()}`}
                    >
                      {language === 'hi' ? 'इतिहास' : 'History'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={() => handleSetPriceAlert(commodity.name)}
                      data-testid={`button-alert-${commodity.name.toLowerCase()}`}
                    >
                      {language === 'hi' ? 'अलर्ट' : 'Alert'}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trending" className="space-y-4">
          {/* Top Gainers */}
          <Card className="p-4">
            <h3 className="font-semibold mb-3 text-foreground">
              {language === 'hi' ? 'सबसे ज्यादा बढ़ोतरी' : 'Top Gainers'}
            </h3>
            <div className="space-y-2">
              {commodities
                .filter(c => c.trend === 'up')
                .sort((a, b) => b.changePercent - a.changePercent)
                .slice(0, 3)
                .map((commodity, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-green-50">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-foreground text-sm">
                        {language === 'hi' ? commodity.hindiName : commodity.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600 text-sm">
                        +{commodity.changePercent}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        ₹{commodity.currentPrice.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </Card>

          {/* Top Decliners */}
          <Card className="p-4">
            <h3 className="font-semibold mb-3 text-foreground">
              {language === 'hi' ? 'सबसे ज्यादा गिरावट' : 'Top Decliners'}
            </h3>
            <div className="space-y-2">
              {commodities
                .filter(c => c.trend === 'down')
                .sort((a, b) => a.changePercent - b.changePercent)
                .slice(0, 3)
                .map((commodity, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-red-50">
                    <div className="flex items-center space-x-3">
                      <TrendingDown className="w-4 h-4 text-red-600" />
                      <span className="font-medium text-foreground text-sm">
                        {language === 'hi' ? commodity.hindiName : commodity.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-red-600 text-sm">
                        {commodity.changePercent}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        ₹{commodity.currentPrice.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))
              }
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Price Alert Subscription */}
      <Card className="p-6 border-agricultural-gold/20">
        <div className="text-center space-y-3">
          <h3 className="text-lg font-semibold text-foreground">
            {language === 'hi' ? 'मूल्य अलर्ट सेवा' : 'Price Alert Service'}
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {language === 'hi'
              ? 'मूल्य बदलाव पर तत्काल अलर्ट प्राप्त करें। अपनी फसल के लिए बेहतरीन समय चुनें।'
              : 'Get instant alerts on price changes. Choose the best time to sell your crops.'
            }
          </p>
          <Button className="mt-2" data-testid="button-setup-alerts">
            {language === 'hi' ? 'अलर्ट सेटअप करें' : 'Setup Price Alerts'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
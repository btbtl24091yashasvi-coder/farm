import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Cloud, 
  Coins, 
  TrendingUp, 
  Users, 
  Upload, 
  MessageCircle,
  Sun,
  Droplets,
  AlertTriangle,
  IndianRupee,
  Package
} from "lucide-react";
import AIChat from "./AIChat";
import farmerImage from "@assets/generated_images/Indian_farmer_with_crops_d67c6c55.png";

interface DashboardProps {
  language?: string;
  onNavigate?: (page: string) => void;
}

export default function Dashboard({ language = "en", onNavigate }: DashboardProps) {
  const [tokenBalance] = useState(1250);

  //todo: remove mock functionality
  const weatherData = {
    temperature: 28,
    condition: 'cloudy',
    location: language === 'hi' ? 'पंजाब, भारत' : 'Punjab, India',
    alerts: 1
  };

  //todo: remove mock functionality
  const marketData = {
    topGainer: { name: language === 'hi' ? 'प्याज' : 'Onion', change: '+10%' },
    activePrices: 6
  };

  //todo: remove mock functionality
  const sampleData = {
    availableSamples: 12,
    activeTracks: 3,
    successfulTrades: 1234
  };

  const quickActions = [
    {
      title: language === 'hi' ? 'फसल विश्लेषण' : 'Crop Analysis',
      description: language === 'hi' ? 'तस्वीर अपलोड करके गुणवत्ता जांचें' : 'Upload image for quality check',
      icon: <Upload className="w-6 h-6" />,
      color: 'text-agricultural-green',
      bgColor: 'bg-agricultural-green/10',
      action: () => onNavigate?.('analysis')
    },
    {
      title: language === 'hi' ? 'बाजार भाव' : 'Market Prices',
      description: language === 'hi' ? 'वर्तमान कमोडिटी दरें देखें' : 'Check current commodity rates',
      icon: <IndianRupee className="w-6 h-6" />,
      color: 'text-agricultural-gold',
      bgColor: 'bg-agricultural-gold/10',
      action: () => onNavigate?.('market')
    },
    {
      title: language === 'hi' ? 'मुफ्त नमूने' : 'Free Samples',
      description: language === 'hi' ? 'सरकारी और किसान नमूने' : 'Government and farmer samples',
      icon: <Package className="w-6 h-6" />,
      color: 'text-agricultural-blue',
      bgColor: 'bg-agricultural-blue/10',
      action: () => onNavigate?.('samples')
    },
    {
      title: language === 'hi' ? 'टोकन भुनाएं' : 'Redeem Tokens',
      description: language === 'hi' ? 'अपने टोकन का उपयोग करें' : 'Use your earned tokens',
      icon: <Coins className="w-6 h-6" />,
      color: 'text-agricultural-brown',
      bgColor: 'bg-agricultural-brown/10',
      action: () => onNavigate?.('rewards')
    }
  ];

  const handleViewWeather = () => {
    onNavigate?.('weather');
    console.log('Navigate to weather');
  };

  const handleViewMarket = () => {
    onNavigate?.('market');
    console.log('Navigate to market');
  };

  const handleViewTokens = () => {
    onNavigate?.('rewards');
    console.log('Navigate to rewards');
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-agricultural-green/10 p-6 md:p-8">
        <div className="flex items-center justify-between">
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary">
                {language === 'hi' ? 'नमस्ते किसान!' : 'Welcome Farmer!'}
              </h1>
              <p className="text-muted-foreground mt-2">
                {language === 'hi'
                  ? 'AI तकनीक के साथ अपनी खेती को बेहतर बनाएं और स्थायी कृषि अपनाएं'
                  : 'Enhance your farming with AI technology and sustainable practices'
                }
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-agricultural-green/20 text-agricultural-green border-agricultural-green/30">
                {language === 'hi' ? 'स्मार्ट कृषि' : 'Smart Farming'}
              </Badge>
              <Badge className="bg-agricultural-gold/20 text-agricultural-gold border-agricultural-gold/30">
                {language === 'hi' ? 'डिजिटल टोकन' : 'Digital Tokens'}
              </Badge>
              <Badge className="bg-agricultural-blue/20 text-agricultural-blue border-agricultural-blue/30">
                {language === 'hi' ? 'AI सहायक' : 'AI Assistant'}
              </Badge>
            </div>
          </div>
          
          <div className="hidden md:block w-32 h-32 lg:w-40 lg:h-40">
            <img
              src={farmerImage}
              alt="Farmer with crops"
              className="w-full h-full object-cover rounded-lg"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Weather Widget */}
        <Card className="p-4 hover-elevate cursor-pointer" onClick={handleViewWeather} data-testid="card-weather">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-blue-100">
              <Cloud className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                {weatherData.temperature}°C
              </p>
              <p className="text-xs text-muted-foreground">{weatherData.location}</p>
              {weatherData.alerts > 0 && (
                <div className="flex items-center space-x-1 mt-1">
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                  <span className="text-xs text-red-600">
                    {weatherData.alerts} {language === 'hi' ? 'चेतावनी' : 'Alert'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Market Widget */}
        <Card className="p-4 hover-elevate cursor-pointer" onClick={handleViewMarket} data-testid="card-market">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-green-100">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                {marketData.topGainer.name} {marketData.topGainer.change}
              </p>
              <p className="text-xs text-muted-foreground">
                {marketData.activePrices} {language === 'hi' ? 'कमोडिटी' : 'Commodities'}
              </p>
            </div>
          </div>
        </Card>

        {/* Token Balance */}
        <Card className="p-4 hover-elevate cursor-pointer" onClick={handleViewTokens} data-testid="card-tokens">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-yellow-100">
              <Coins className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                {tokenBalance.toLocaleString()} {language === 'hi' ? 'टोकन' : 'Tokens'}
              </p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'बैलेंस उपलब्ध' : 'Balance Available'}
              </p>
            </div>
          </div>
        </Card>

        {/* Samples Widget */}
        <Card className="p-4 hover-elevate cursor-pointer" onClick={() => onNavigate?.('samples')} data-testid="card-samples">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-purple-100">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                {sampleData.availableSamples} {language === 'hi' ? 'नमूने' : 'Samples'}
              </p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'उपलब्ध' : 'Available'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4 text-foreground">
          {language === 'hi' ? 'त्वरित सेवाएं' : 'Quick Actions'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border hover-elevate cursor-pointer transition-all"
              onClick={action.action}
              data-testid={`action-${action.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="space-y-3">
                <div className={`w-12 h-12 rounded-lg ${action.bgColor} flex items-center justify-center`}>
                  <div className={action.color}>
                    {action.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-sm">{action.title}</h3>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Activity & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">
            {language === 'hi' ? 'हाल की गतिविधि' : 'Recent Activity'}
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
              <div className="p-2 rounded-full bg-agricultural-green/20">
                <Upload className="w-4 h-4 text-agricultural-green" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {language === 'hi' ? 'पुआल का विश्लेषण पूरा' : 'Straw analysis completed'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === 'hi' ? '₹1,240 कमाने की सिफारिश' : 'Recommended ₹1,240 earning'}
                </p>
              </div>
              <Badge className="bg-agricultural-green/20 text-agricultural-green text-xs">
                +50 {language === 'hi' ? 'टोकन' : 'Tokens'}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
              <div className="p-2 rounded-full bg-agricultural-blue/20">
                <MessageCircle className="w-4 h-4 text-agricultural-blue" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {language === 'hi' ? 'AI सुझाव लागू किए' : 'AI recommendations implemented'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === 'hi' ? 'मिट्टी स्वास्थ्य सुधार' : 'Soil health improvement'}
                </p>
              </div>
              <Badge className="bg-agricultural-blue/20 text-agricultural-blue text-xs">
                +25 {language === 'hi' ? 'टोकन' : 'Tokens'}
              </Badge>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
              <div className="p-2 rounded-full bg-agricultural-gold/20">
                <Package className="w-4 h-4 text-agricultural-gold" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {language === 'hi' ? 'नमूना अनुरोध स्वीकृत' : 'Sample request approved'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === 'hi' ? 'गेहूं बीज - 100g' : 'Wheat seeds - 100g'}
                </p>
              </div>
              <Badge className="bg-agricultural-gold/20 text-agricultural-gold text-xs">
                {language === 'hi' ? 'वितरण में' : 'In Transit'}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Progress & Goals */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-foreground">
            {language === 'hi' ? 'प्रगति और लक्ष्य' : 'Progress & Goals'}
          </h3>
          <div className="space-y-4">
            {/* Monthly Sustainability Goal */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">
                  {language === 'hi' ? 'मासिक स्थायित्व लक्ष्य' : 'Monthly Sustainability Goal'}
                </span>
                <span className="text-foreground">75%</span>
              </div>
              <Progress value={75} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {language === 'hi' ? '3 और स्थायी अभ्यास अपनाएं' : 'Adopt 3 more sustainable practices'}
              </p>
            </div>

            {/* Token Milestone */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">
                  {language === 'hi' ? 'अगला टोकन पुरस्कार' : 'Next Token Reward'}
                </span>
                <span className="text-foreground">1,250 / 1,500</span>
              </div>
              <Progress value={83} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {language === 'hi' ? '250 टोकन और चाहिए प्रीमियम बीज के लिए' : '250 more tokens for premium seeds'}
              </p>
            </div>

            {/* Community Impact */}
            <div className="p-3 rounded-lg bg-agricultural-green/5 border border-agricultural-green/20">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-4 h-4 text-agricultural-green" />
                <span className="text-sm font-medium text-foreground">
                  {language === 'hi' ? 'समुदायिक प्रभाव' : 'Community Impact'}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {language === 'hi'
                  ? 'आपने 15 किसानों की स्थायी कृषि अपनाने में मदद की'
                  : 'You helped 15 farmers adopt sustainable practices'
                }
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* AI Chat Component */}
      <AIChat language={language} />
    </div>
  );
}
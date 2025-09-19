import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, AlertTriangle, MapPin } from "lucide-react";

interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
  forecast: {
    day: string;
    condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy';
    high: number;
    low: number;
    rainChance: number;
  }[];
  alerts: {
    id: string;
    type: 'warning' | 'advisory' | 'watch';
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }[];
}

interface WeatherDashboardProps {
  language?: string;
}

export default function WeatherDashboard({ language = "en" }: WeatherDashboardProps) {
  //todo: remove mock functionality
  const weatherData: WeatherData = {
    location: language === 'hi' ? 'पंजाब, भारत' : 'Punjab, India',
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    condition: 'cloudy',
    forecast: [
      { day: language === 'hi' ? 'आज' : 'Today', condition: 'cloudy', high: 30, low: 22, rainChance: 20 },
      { day: language === 'hi' ? 'कल' : 'Tomorrow', condition: 'rainy', high: 26, low: 20, rainChance: 80 },
      { day: language === 'hi' ? 'परसों' : 'Day After', condition: 'sunny', high: 32, low: 24, rainChance: 10 },
      { day: language === 'hi' ? 'शुक्रवार' : 'Friday', condition: 'cloudy', high: 29, low: 23, rainChance: 30 },
    ],
    alerts: [
      {
        id: '1',
        type: 'warning',
        title: language === 'hi' ? 'भारी बारिश की चेतावनी' : 'Heavy Rain Warning',
        description: language === 'hi' 
          ? 'कल भारी बारिश की संभावना। फसल की सुरक्षा के उपाय करें।'
          : 'Heavy rainfall expected tomorrow. Take protective measures for crops.',
        priority: 'high'
      }
    ]
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return <Sun className="w-8 h-8 text-yellow-500" />;
      case 'cloudy': return <Cloud className="w-8 h-8 text-gray-500" />;
      case 'rainy': return <CloudRain className="w-8 h-8 text-blue-500" />;
      case 'stormy': return <CloudRain className="w-8 h-8 text-purple-500" />;
      default: return <Sun className="w-8 h-8 text-yellow-500" />;
    }
  };

  const getAlertBadgeStyle = (type: string, priority: string) => {
    if (priority === 'high') {
      return 'bg-red-100 text-red-800 border-red-200';
    } else if (type === 'warning') {
      return 'bg-orange-100 text-orange-800 border-orange-200';
    }
    return 'bg-blue-100 text-blue-800 border-blue-200';
  };

  const handleViewDetails = () => {
    console.log('View weather details clicked');
  };

  const handleSetAlert = () => {
    console.log('Set weather alert clicked');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary">
          {language === 'hi' ? 'मौसम अपडेट' : 'Weather Updates'}
        </h2>
        <p className="text-muted-foreground">
          {language === 'hi'
            ? 'स्थानीय मौसम की जानकारी और कृषि चेतावनी'
            : 'Local weather information and agricultural advisories'
          }
        </p>
      </div>

      {/* Weather Alerts */}
      {weatherData.alerts.length > 0 && (
        <Card className="p-4 border-red-200 bg-red-50">
          <div className="space-y-3">
            {weatherData.alerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-red-800">{alert.title}</h4>
                    <Badge className={getAlertBadgeStyle(alert.type, alert.priority)} variant="outline">
                      {alert.type.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-red-700">{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Current Weather */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <span className="font-medium text-foreground">{weatherData.location}</span>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleSetAlert}
            data-testid="button-set-alert"
          >
            {language === 'hi' ? 'अलर्ट सेट करें' : 'Set Alert'}
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Main Temperature */}
          <div className="md:col-span-1">
            <div className="text-center space-y-2">
              {getWeatherIcon(weatherData.condition)}
              <div className="text-3xl font-bold text-foreground">
                {weatherData.temperature}°C
              </div>
              <p className="text-sm text-muted-foreground capitalize">
                {weatherData.condition}
              </p>
            </div>
          </div>

          {/* Weather Metrics */}
          <div className="md:col-span-3">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <Thermometer className="w-6 h-6 text-red-500 mx-auto" />
                <div className="text-xl font-semibold text-foreground">
                  {weatherData.temperature}°C
                </div>
                <p className="text-xs text-muted-foreground">
                  {language === 'hi' ? 'तापमान' : 'Temperature'}
                </p>
              </div>
              <div className="text-center space-y-2">
                <Droplets className="w-6 h-6 text-blue-500 mx-auto" />
                <div className="text-xl font-semibold text-foreground">
                  {weatherData.humidity}%
                </div>
                <p className="text-xs text-muted-foreground">
                  {language === 'hi' ? 'नमी' : 'Humidity'}
                </p>
              </div>
              <div className="text-center space-y-2">
                <Wind className="w-6 h-6 text-green-500 mx-auto" />
                <div className="text-xl font-semibold text-foreground">
                  {weatherData.windSpeed} km/h
                </div>
                <p className="text-xs text-muted-foreground">
                  {language === 'hi' ? 'हवा की गति' : 'Wind Speed'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* 4-Day Forecast */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">
          {language === 'hi' ? '4 दिन का पूर्वानुमान' : '4-Day Forecast'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {weatherData.forecast.map((day, index) => (
            <div key={index} className="text-center space-y-3 p-3 rounded-lg bg-muted/30">
              <p className="font-medium text-foreground text-sm">{day.day}</p>
              <div className="flex justify-center">
                {getWeatherIcon(day.condition)}
              </div>
              <div className="space-y-1">
                <div className="flex justify-center space-x-2">
                  <span className="font-semibold text-foreground">{day.high}°</span>
                  <span className="text-muted-foreground">{day.low}°</span>
                </div>
                <div className="flex items-center justify-center space-x-1 text-xs text-muted-foreground">
                  <Droplets className="w-3 h-3" />
                  <span>{day.rainChance}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Agricultural Recommendations */}
      <Card className="p-6 border-agricultural-green/20">
        <h3 className="text-lg font-semibold mb-4 text-foreground">
          {language === 'hi' ? 'कृषि सुझाव' : 'Agricultural Recommendations'}
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 rounded-lg bg-agricultural-green/5">
            <CloudRain className="w-5 h-5 text-agricultural-blue flex-shrink-0 mt-1" />
            <div>
              <p className="font-medium text-foreground text-sm">
                {language === 'hi' ? 'बारिश की तैयारी' : 'Rain Preparation'}
              </p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi'
                  ? 'कल होने वाली बारिश के लिए फसल में जल निकासी की व्यवस्था करें'
                  : 'Prepare drainage systems for tomorrow\'s expected rainfall'
                }
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 rounded-lg bg-agricultural-gold/5">
            <Sun className="w-5 h-5 text-agricultural-gold flex-shrink-0 mt-1" />
            <div>
              <p className="font-medium text-foreground text-sm">
                {language === 'hi' ? 'सिंचाई की सिफारिश' : 'Irrigation Advice'}
              </p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi'
                  ? 'अगले 3 दिन तक सिंचाई की जरूरत नहीं, प्राकृतिक बारिश पर्याप्त होगी'
                  : 'No irrigation needed for next 3 days, natural rainfall will be sufficient'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Button 
            variant="outline"
            onClick={handleViewDetails}
            data-testid="button-view-details"
          >
            {language === 'hi' ? 'विस्तृत जानकारी' : 'View Detailed Forecast'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LanguageSelector from "@/components/LanguageSelector";
import Dashboard from "@/components/Dashboard";
import ImageAnalysis from "@/components/ImageAnalysis";
import TokenRewards from "@/components/TokenRewards";
import WeatherDashboard from "@/components/WeatherDashboard";
import MarketPrices from "@/components/MarketPrices";
import SampleTracking from "@/components/SampleTracking";
import AIChat from "@/components/AIChat";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

function Router() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    console.log('Language selected:', language);
  };

  const handleLocationRequest = () => {
    console.log('Location access requested');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    console.log('Navigate to:', page);
  };

  const renderPage = () => {
    if (!selectedLanguage) {
      return (
        <LanguageSelector 
          onLanguageSelect={handleLanguageSelect}
          onLocationRequest={handleLocationRequest}
        />
      );
    }

    const language = selectedLanguage.code;
    
    switch (currentPage) {
      case "dashboard":
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
              <Dashboard language={language} onNavigate={handleNavigate} />
            </div>
          </div>
        );
      case "analysis":
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <button 
                  onClick={() => handleNavigate("dashboard")}
                  className="text-primary hover:text-primary/80 mb-4"
                  data-testid="button-back-dashboard"
                >
                  ← {language === 'hi' ? 'डैशबोर्ड पर वापस' : 'Back to Dashboard'}
                </button>
              </div>
              <ImageAnalysis language={language} />
            </div>
          </div>
        );
      case "rewards":
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <button 
                  onClick={() => handleNavigate("dashboard")}
                  className="text-primary hover:text-primary/80 mb-4"
                  data-testid="button-back-dashboard"
                >
                  ← {language === 'hi' ? 'डैशबोर्ड पर वापस' : 'Back to Dashboard'}
                </button>
              </div>
              <TokenRewards language={language} />
            </div>
          </div>
        );
      case "weather":
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <button 
                  onClick={() => handleNavigate("dashboard")}
                  className="text-primary hover:text-primary/80 mb-4"
                  data-testid="button-back-dashboard"
                >
                  ← {language === 'hi' ? 'डैशबोर्ड पर वापस' : 'Back to Dashboard'}
                </button>
              </div>
              <WeatherDashboard language={language} />
            </div>
          </div>
        );
      case "market":
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6">
                <button 
                  onClick={() => handleNavigate("dashboard")}
                  className="text-primary hover:text-primary/80 mb-4"
                  data-testid="button-back-dashboard"
                >
                  ← {language === 'hi' ? 'डैशबोर्ड पर वापस' : 'Back to Dashboard'}
                </button>
              </div>
              <MarketPrices language={language} />
            </div>
          </div>
        );
      case "samples":
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6">
                <button 
                  onClick={() => handleNavigate("dashboard")}
                  className="text-primary hover:text-primary/80 mb-4"
                  data-testid="button-back-dashboard"
                >
                  ← {language === 'hi' ? 'डैशबोर्ड पर वापस' : 'Back to Dashboard'}
                </button>
              </div>
              <SampleTracking language={language} />
            </div>
          </div>
        );
      default:
        return (
          <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
              <Dashboard language={language} onNavigate={handleNavigate} />
            </div>
          </div>
        );
    }
  };

  return (
    <Switch>
      <Route path="/">
        {renderPage()}
      </Route>
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
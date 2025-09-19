import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇮🇳" },
  { code: "hi", name: "Hindi", nativeName: "हिंदी", flag: "🇮🇳" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇮🇳" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
];

interface LanguageSelectorProps {
  onLanguageSelect: (language: Language) => void;
  onLocationRequest: () => void;
}

export default function LanguageSelector({ onLanguageSelect, onLocationRequest }: LanguageSelectorProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [locationPermission, setLocationPermission] = useState(false);

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    console.log(`Selected language: ${language.name}`);
  };

  const handleLocationPermission = () => {
    setLocationPermission(true);
    onLocationRequest();
    console.log('Location permission requested');
  };

  const handleContinue = () => {
    if (selectedLanguage) {
      onLanguageSelect(selectedLanguage);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-primary">AgriTech</h1>
          <h2 className="text-xl text-muted-foreground">Choose Your Language | भाषा चुनें</h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Select your preferred language for personalized farming guidance and support
          </p>
        </div>

        {/* Language Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {languages.map((language) => (
            <Card
              key={language.code}
              className={`p-4 cursor-pointer hover-elevate transition-all ${
                selectedLanguage?.code === language.code ? 'ring-2 ring-primary bg-accent' : ''
              }`}
              onClick={() => handleLanguageSelect(language)}
              data-testid={`card-language-${language.code}`}
            >
              <div className="text-center space-y-2">
                <div className="text-2xl">{language.flag}</div>
                <div className="text-sm font-medium text-foreground">{language.name}</div>
                <div className="text-xs text-muted-foreground">{language.nativeName}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Location Permission */}
        {selectedLanguage && (
          <Card className="p-6 border-agricultural-blue/20">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-agricultural-blue flex-shrink-0 mt-1" />
              <div className="flex-1 space-y-3">
                <h3 className="text-lg font-medium text-foreground">
                  Enable Location Services
                </h3>
                <p className="text-sm text-muted-foreground">
                  We'll use your location to provide personalized weather alerts, local market prices, and region-specific farming advice.
                </p>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant={locationPermission ? "secondary" : "default"}
                    onClick={handleLocationPermission}
                    data-testid="button-location-permission"
                    disabled={locationPermission}
                  >
                    <Globe className="w-4 h-4 mr-2" />
                    {locationPermission ? "Location Enabled" : "Allow Location Access"}
                  </Button>
                  {locationPermission && <Badge variant="secondary">Recommended</Badge>}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Continue Button */}
        {selectedLanguage && locationPermission && (
          <div className="text-center">
            <Button 
              size="lg" 
              onClick={handleContinue}
              data-testid="button-continue"
              className="min-w-40"
            >
              Continue to Dashboard
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Camera, Scan, AlertTriangle, DollarSign, Leaf } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import strawComparisonImage from "@assets/generated_images/Soil_fertility_comparison_6e5e9ac9.png";

interface AnalysisResult {
  quality: 'excellent' | 'good' | 'fair' | 'poor';
  moisture: number;
  quantity: number;
  estimatedPrice: number;
  soilImpact: {
    burning: string;
    selling: string;
  };
}

interface ImageAnalysisProps {
  language?: string;
}

export default function ImageAnalysis({ language = "en" }: ImageAnalysisProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setAnalysisResult(null);
    console.log('File selected:', file.name);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFileSelect(files[0]);
    }
  };

  const analyzeImage = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisProgress(100);
      setAnalysisResult({
        quality: 'good',
        moisture: 12.5,
        quantity: 8.2,
        estimatedPrice: 1240,
        soilImpact: {
          burning: 'Reduces soil fertility by 25-30%',
          selling: 'Earn ₹1,240 and support sustainable farming'
        }
      });
      setIsAnalyzing(false);
      console.log('Image analysis completed');
    }, 2500);
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-blue-600 bg-blue-50';
      case 'fair': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary">
          {language === 'hi' ? 'फसल विश्लेषण' : 'Crop Analysis'}
        </h2>
        <p className="text-muted-foreground">
          {language === 'hi'
            ? 'अपनी फसल की तस्वीर अपलोड करें और गुणवत्ता, नमी की मात्रा और मूल्य जांचें'
            : 'Upload your crop image to check quality, moisture content, and fair price'
          }
        </p>
      </div>

      {/* Upload Area */}
      <Card className="p-6">
        {!previewUrl ? (
          <div
            className="border-2 border-dashed border-muted rounded-lg p-8 text-center hover-elevate cursor-pointer"
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => document.getElementById('file-input')?.click()}
            data-testid="area-image-upload"
          >
            <div className="space-y-4">
              <div className="flex justify-center space-x-4">
                <Upload className="w-12 h-12 text-muted-foreground" />
                <Camera className="w-12 h-12 text-muted-foreground" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">
                  {language === 'hi' ? 'तस्वीर अपलोड करें' : 'Upload Image'}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {language === 'hi'
                    ? 'खींचकर छोड़ें या क्लिक करके चुनें'
                    : 'Drag and drop or click to select'
                  }
                </p>
              </div>
              <div className="flex justify-center space-x-2">
                <Button variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  {language === 'hi' ? 'फ़ाइल चुनें' : 'Choose File'}
                </Button>
                <Button variant="outline" size="sm">
                  <Camera className="w-4 h-4 mr-2" />
                  {language === 'hi' ? 'कैमरा खोलें' : 'Take Photo'}
                </Button>
              </div>
            </div>
            <input
              id="file-input"
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              data-testid="input-file-upload"
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <img
                src={previewUrl}
                alt="Uploaded crop"
                className="max-h-64 rounded-lg object-cover"
                data-testid="img-preview"
              />
            </div>
            <div className="flex justify-center space-x-2">
              <Button
                onClick={analyzeImage}
                disabled={isAnalyzing}
                data-testid="button-analyze"
              >
                {isAnalyzing ? (
                  <>
                    <Scan className="w-4 h-4 mr-2 animate-spin" />
                    {language === 'hi' ? 'विश्लेषण कर रहे हैं...' : 'Analyzing...'}
                  </>
                ) : (
                  <>
                    <Scan className="w-4 h-4 mr-2" />
                    {language === 'hi' ? 'विश्लेषण शुरू करें' : 'Analyze Image'}
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setPreviewUrl(null);
                  setSelectedFile(null);
                  setAnalysisResult(null);
                }}
                data-testid="button-reset"
              >
                {language === 'hi' ? 'नई तस्वीर' : 'New Image'}
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>{language === 'hi' ? 'विश्लेषण प्रगति' : 'Analysis Progress'}</span>
              <span>{analysisProgress}%</span>
            </div>
            <Progress value={analysisProgress} className="w-full" />
          </div>
        </Card>
      )}

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-4">
          {/* Quality and Metrics */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              {language === 'hi' ? 'विश्लेषण परिणाम' : 'Analysis Results'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center space-y-2">
                <div className="text-2xl font-bold text-primary">
                  <Badge className={getQualityColor(analysisResult.quality)} variant="secondary">
                    {analysisResult.quality.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'hi' ? 'गुणवत्ता' : 'Quality'}
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="text-2xl font-bold text-agricultural-blue">
                  {analysisResult.moisture}%
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'hi' ? 'नमी की मात्रा' : 'Moisture Content'}
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="text-2xl font-bold text-agricultural-brown">
                  {analysisResult.quantity} kg
                </div>
                <p className="text-sm text-muted-foreground">
                  {language === 'hi' ? 'अनुमानित मात्रा' : 'Estimated Quantity'}
                </p>
              </div>
            </div>
          </Card>

          {/* Price and Impact Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Selling Benefits */}
            <Card className="p-6 border-agricultural-green/20">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5 text-agricultural-green" />
                  <h4 className="font-semibold text-foreground">
                    {language === 'hi' ? 'बेचने के फायदे' : 'Selling Benefits'}
                  </h4>
                </div>
                <div className="text-3xl font-bold text-agricultural-green">
                  ₹{analysisResult.estimatedPrice.toLocaleString()}
                </div>
                <p className="text-sm text-muted-foreground">
                  {analysisResult.soilImpact.selling}
                </p>
                <Badge variant="secondary" className="bg-agricultural-green/10 text-agricultural-green">
                  +50 {language === 'hi' ? 'टोकन' : 'Tokens'}
                </Badge>
              </div>
            </Card>

            {/* Burning Warning */}
            <Card className="p-6 border-agricultural-orange/20">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-agricultural-orange" />
                  <h4 className="font-semibold text-foreground">
                    {language === 'hi' ? 'जलाने के नुकसान' : 'Burning Impact'}
                  </h4>
                </div>
                <div className="text-3xl font-bold text-agricultural-orange">
                  ₹0
                </div>
                <p className="text-sm text-muted-foreground">
                  {analysisResult.soilImpact.burning}
                </p>
                <Badge variant="destructive">
                  <Leaf className="w-3 h-3 mr-1" />
                  {language === 'hi' ? 'मिट्टी को नुकसान' : 'Soil Damage'}
                </Badge>
              </div>
            </Card>
          </div>

          {/* Visual Comparison */}
          <Card className="p-6">
            <h4 className="font-semibold mb-4 text-center text-foreground">
              {language === 'hi' ? 'मिट्टी की उर्वरता का तुलना' : 'Soil Fertility Comparison'}
            </h4>
            <div className="flex justify-center">
              <img
                src={strawComparisonImage}
                alt="Soil fertility comparison"
                className="max-h-48 rounded-lg object-cover"
                data-testid="img-comparison"
              />
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
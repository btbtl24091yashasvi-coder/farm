import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { User, Package, ArrowRight, CheckCircle, Clock, Users, Gift } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface SampleTransaction {
  id: string;
  provider: {
    name: string;
    location: string;
    rating: number;
  };
  recipient: {
    name: string;
    location: string;
  };
  sampleType: string;
  quantity: string;
  status: 'pending' | 'shipped' | 'delivered' | 'tested' | 'bulk_order';
  date: Date;
  estimatedDelivery?: Date;
  bulkOrderValue?: number;
}

interface SampleTrackingProps {
  language?: string;
}

export default function SampleTracking({ language = "en" }: SampleTrackingProps) {
  const [activeTab, setActiveTab] = useState("available");

  //todo: remove mock functionality
  const availableSamples = [
    {
      id: "1",
      provider: "Government Seed Corp",
      sampleType: language === 'hi' ? 'उन्नत गेहूं बीज' : 'Premium Wheat Seeds',
      quantity: "100g",
      description: language === 'hi' 
        ? 'उच्च उत्पादन और रोग प्रतिरोधी किस्म। 5-10% मुफ्त नमूना।'
        : 'High yield and disease resistant variety. 5-10% free sample.',
      availableQuantity: 500,
      requestedQuantity: 245,
      location: "Punjab Agricultural University",
      rating: 4.8
    },
    {
      id: "2",
      provider: "Farmer Collective",
      sampleType: language === 'hi' ? 'जैविक धान' : 'Organic Rice Seeds',
      quantity: "150g",
      description: language === 'hi'
        ? 'पूर्णतः जैविक, रासायनिक मुक्त धान के बीज। सीमित मात्रा में उपलब्ध।'
        : 'Completely organic, chemical-free rice seeds. Limited quantity available.',
      availableQuantity: 200,
      requestedQuantity: 89,
      location: "Haryana Farmer Group",
      rating: 4.6
    }
  ];

  //todo: remove mock functionality
  const sampleTransactions: SampleTransaction[] = [
    {
      id: "ST001",
      provider: {
        name: "Rajesh Kumar",
        location: "Ludhiana, Punjab",
        rating: 4.7
      },
      recipient: {
        name: "Priya Sharma",
        location: "Amritsar, Punjab"
      },
      sampleType: language === 'hi' ? 'गेहूं के बीज' : 'Wheat Seeds',
      quantity: "100g",
      status: "bulk_order",
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      bulkOrderValue: 45000
    },
    {
      id: "ST002",
      provider: {
        name: "Punjab Agri Dept",
        location: "Chandigarh",
        rating: 4.9
      },
      recipient: {
        name: "Sukhwinder Singh",
        location: "Bathinda, Punjab"
      },
      sampleType: language === 'hi' ? 'कपास बीज' : 'Cotton Seeds',
      quantity: "50g",
      status: "delivered",
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      estimatedDelivery: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
      id: "ST003",
      provider: {
        name: "Gurpreet Kaur",
        location: "Jalandhar, Punjab",
        rating: 4.5
      },
      recipient: {
        name: "Manpreet Pal",
        location: "Patiala, Punjab"
      },
      sampleType: language === 'hi' ? 'सरसों बीज' : 'Mustard Seeds',
      quantity: "75g",
      status: "shipped",
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'shipped': return <Package className="w-4 h-4 text-blue-500" />;
      case 'delivered': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'tested': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'bulk_order': return <Gift className="w-4 h-4 text-agricultural-gold" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>;
      case 'shipped':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Shipped</Badge>;
      case 'delivered':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Delivered</Badge>;
      case 'tested':
        return <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">Tested</Badge>;
      case 'bulk_order':
        return <Badge className="bg-agricultural-gold/20 text-agricultural-gold border-agricultural-gold/30">Bulk Order</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleRequestSample = (sampleId: string) => {
    console.log('Requesting sample:', sampleId);
  };

  const handleViewDetails = (transactionId: string) => {
    console.log('View details for:', transactionId);
  };

  const handleProvideSample = () => {
    console.log('Provide sample clicked');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary">
          {language === 'hi' ? 'नमूना ट्रैकिंग' : 'Sample Tracking'}
        </h2>
        <p className="text-muted-foreground">
          {language === 'hi'
            ? 'सरकारी और किसानों द्वारा दिए गए मुफ्त नमूनों की पूरी पारदर्शिता'
            : 'Complete transparency of free samples from government and farmers'
          }
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="available">
            {language === 'hi' ? 'उपलब्ध नमूने' : 'Available Samples'}
          </TabsTrigger>
          <TabsTrigger value="tracking">
            {language === 'hi' ? 'ट्रैकिंग' : 'Tracking'}
          </TabsTrigger>
          <TabsTrigger value="provide">
            {language === 'hi' ? 'नमूना दें' : 'Provide Sample'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-4">
          {/* Available Samples */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableSamples.map((sample) => (
              <Card key={sample.id} className="p-6 hover-elevate">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{sample.sampleType}</h3>
                      <p className="text-sm text-muted-foreground">{sample.provider}</p>
                    </div>
                    <Badge className="bg-agricultural-green/20 text-agricultural-green border-agricultural-green/30">
                      {language === 'hi' ? 'मुफ्त' : 'Free'}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">{sample.description}</p>

                  {/* Availability Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {language === 'hi' ? 'उपलब्धता' : 'Availability'}
                      </span>
                      <span className="text-foreground">
                        {sample.availableQuantity - sample.requestedQuantity} / {sample.availableQuantity}
                      </span>
                    </div>
                    <Progress 
                      value={((sample.availableQuantity - sample.requestedQuantity) / sample.availableQuantity) * 100} 
                      className="h-2" 
                    />
                  </div>

                  {/* Location and Rating */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{sample.location}</span>
                    <div className="flex items-center space-x-1">
                      <span>★</span>
                      <span>{sample.rating}</span>
                    </div>
                  </div>

                  {/* Request Button */}
                  <Button 
                    className="w-full" 
                    onClick={() => handleRequestSample(sample.id)}
                    data-testid={`button-request-${sample.id}`}
                    disabled={sample.requestedQuantity >= sample.availableQuantity}
                  >
                    {sample.requestedQuantity >= sample.availableQuantity
                      ? (language === 'hi' ? 'समाप्त' : 'Out of Stock')
                      : (language === 'hi' ? 'नमूना मांगें' : 'Request Sample')
                    }
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4">
          {/* Transaction History */}
          <div className="space-y-4">
            {sampleTransactions.map((transaction) => (
              <Card key={transaction.id} className="p-4">
                <div className="space-y-4">
                  {/* Transaction Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {transaction.sampleType} - {transaction.quantity}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {language === 'hi' ? 'ट्रैकिंग ID: ' : 'Tracking ID: '}{transaction.id}
                      </p>
                    </div>
                    {getStatusBadge(transaction.status)}
                  </div>

                  {/* Provider and Recipient */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    {/* Provider */}
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>{transaction.provider.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground text-sm">{transaction.provider.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'hi' ? 'प्रदाता' : 'Provider'} • {transaction.provider.location}
                        </p>
                        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <span>★</span>
                          <span>{transaction.provider.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flex justify-center">
                      <ArrowRight className="w-5 h-5 text-muted-foreground" />
                    </div>

                    {/* Recipient */}
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>{transaction.recipient.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground text-sm">{transaction.recipient.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'hi' ? 'प्राप्तकर्ता' : 'Recipient'} • {transaction.recipient.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status and Details */}
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      {getStatusIcon(transaction.status)}
                      <span>
                        {language === 'hi' ? 'तारीख: ' : 'Date: '}
                        {transaction.date.toLocaleDateString()}
                      </span>
                    </div>
                    
                    {transaction.status === 'bulk_order' && transaction.bulkOrderValue && (
                      <div className="text-right">
                        <p className="text-sm font-semibold text-agricultural-gold">
                          {language === 'hi' ? 'बल्क ऑर्डर: ₹' : 'Bulk Order: ₹'}
                          {transaction.bulkOrderValue.toLocaleString()}
                        </p>
                        <Badge className="bg-agricultural-gold/20 text-agricultural-gold text-xs">
                          {language === 'hi' ? 'सफल व्यापार' : 'Successful Trade'}
                        </Badge>
                      </div>
                    )}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(transaction.id)}
                      data-testid={`button-details-${transaction.id}`}
                    >
                      {language === 'hi' ? 'विवरण' : 'Details'}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="provide" className="space-y-4">
          {/* Provide Sample Form */}
          <Card className="p-6">
            <div className="text-center space-y-4">
              <Users className="w-12 h-12 text-agricultural-green mx-auto" />
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {language === 'hi' ? 'समुदाय में योगदान दें' : 'Contribute to Community'}
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  {language === 'hi'
                    ? 'अपने बेहतरीन बीजों के नमूने अन्य किसानों के साथ साझा करें और पारस्परिक सहयोग बढ़ाएं।'
                    : 'Share samples of your best seeds with fellow farmers and build mutual cooperation.'
                  }
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <Package className="w-8 h-8 text-agricultural-blue mx-auto" />
                  <p className="text-sm font-medium text-foreground">
                    {language === 'hi' ? 'नमूना पैकेजिंग' : 'Sample Packaging'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {language === 'hi' ? 'मुफ्त पैकेजिंग सुविधा' : 'Free packaging facility'}
                  </p>
                </div>
                <div className="space-y-2">
                  <CheckCircle className="w-8 h-8 text-agricultural-green mx-auto" />
                  <p className="text-sm font-medium text-foreground">
                    {language === 'hi' ? 'गुणवत्ता जांच' : 'Quality Check'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {language === 'hi' ? 'प्रमाणित गुणवत्ता जांच' : 'Certified quality testing'}
                  </p>
                </div>
                <div className="space-y-2">
                  <Gift className="w-8 h-8 text-agricultural-gold mx-auto" />
                  <p className="text-sm font-medium text-foreground">
                    {language === 'hi' ? 'टोकन पुरस्कार' : 'Token Rewards'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {language === 'hi' ? 'हर नमूने पर 15 टोकन' : '15 tokens per sample'}
                  </p>
                </div>
              </div>

              <Button 
                className="mt-4" 
                onClick={handleProvideSample}
                data-testid="button-provide-sample"
              >
                {language === 'hi' ? 'नमूना प्रदान करें' : 'Provide Sample'}
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Transparency Stats */}
      <Card className="p-6 border-agricultural-blue/20">
        <h3 className="text-lg font-semibold mb-4 text-center text-foreground">
          {language === 'hi' ? 'पारदर्शिता आंकड़े' : 'Transparency Statistics'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div className="space-y-1">
            <div className="text-2xl font-bold text-agricultural-green">2,847</div>
            <p className="text-sm text-muted-foreground">
              {language === 'hi' ? 'कुल नमूने' : 'Total Samples'}
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-agricultural-blue">1,234</div>
            <p className="text-sm text-muted-foreground">
              {language === 'hi' ? 'सफल डिलीवरी' : 'Successful Deliveries'}
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-agricultural-gold">₹18.7L</div>
            <p className="text-sm text-muted-foreground">
              {language === 'hi' ? 'बल्क ऑर्डर वैल्यू' : 'Bulk Order Value'}
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-agricultural-brown">567</div>
            <p className="text-sm text-muted-foreground">
              {language === 'hi' ? 'सक्रिय किसान' : 'Active Farmers'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
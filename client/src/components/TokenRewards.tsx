import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Coins, Trophy, Leaf, Recycle, Gift, ArrowUp } from "lucide-react";
import tokenImage from "@assets/generated_images/Agricultural_digital_tokens_64941209.png";

interface TokenActivity {
  id: string;
  type: 'earned' | 'redeemed';
  amount: number;
  description: string;
  date: Date;
  icon: React.ReactNode;
}

interface TokenRewardsProps {
  language?: string;
}

export default function TokenRewards({ language = "en" }: TokenRewardsProps) {
  const currentBalance = 1250;
  const nextMilestone = 1500;
  const progressToNext = (currentBalance / nextMilestone) * 100;

  //todo: remove mock functionality
  const recentActivities: TokenActivity[] = [
    {
      id: '1',
      type: 'earned',
      amount: 50,
      description: language === 'hi' ? 'पुआल बेचा गया' : 'Straw sold sustainably',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000),
      icon: <Leaf className="w-4 h-4" />
    },
    {
      id: '2', 
      type: 'earned',
      amount: 25,
      description: language === 'hi' ? 'AI सुझाव अपनाए' : 'Implemented AI recommendation',
      date: new Date(Date.now() - 6 * 60 * 60 * 1000),
      icon: <Trophy className="w-4 h-4" />
    },
    {
      id: '3',
      type: 'earned',
      amount: 30,
      description: language === 'hi' ? 'फीडबैक दिया' : 'Provided feedback',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      icon: <Gift className="w-4 h-4" />
    },
    {
      id: '4',
      type: 'redeemed',
      amount: -75,
      description: language === 'hi' ? 'बीज खरीदे' : 'Redeemed for seeds',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      icon: <Recycle className="w-4 h-4" />
    }
  ];

  const handleRedeemTokens = () => {
    console.log('Redeem tokens clicked');
  };

  const handleViewHistory = () => {
    console.log('View history clicked');
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-primary">
          {language === 'hi' ? 'पुरस्कार टोकन' : 'Reward Tokens'}
        </h2>
        <p className="text-muted-foreground">
          {language === 'hi'
            ? 'टिकाऊ कृषि के लिए टोकन कमाएं और उन्हें बीज, उपकरण के लिए भुनाएं'
            : 'Earn tokens for sustainable farming and redeem them for seeds, tools, and more'
          }
        </p>
      </div>

      {/* Token Balance Card */}
      <Card className="p-6 bg-gradient-to-br from-agricultural-gold/10 to-agricultural-green/10 border-agricultural-gold/20">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              {language === 'hi' ? 'कुल बैलेंस' : 'Total Balance'}
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-agricultural-gold">
                {currentBalance.toLocaleString()}
              </span>
              <Badge className="bg-agricultural-gold/20 text-agricultural-gold border-agricultural-gold/30">
                {language === 'hi' ? 'टोकन' : 'Tokens'}
              </Badge>
            </div>
          </div>
          <div className="w-20 h-20">
            <img
              src={tokenImage}
              alt="Digital tokens"
              className="w-full h-full object-contain"
              data-testid="img-tokens"
            />
          </div>
        </div>

        {/* Progress to Next Milestone */}
        <div className="mt-6 space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{language === 'hi' ? 'अगला पुरस्कार' : 'Next Reward'}</span>
            <span>{currentBalance} / {nextMilestone}</span>
          </div>
          <Progress value={progressToNext} className="h-2" />
          <p className="text-xs text-muted-foreground text-center">
            {language === 'hi'
              ? `${nextMilestone - currentBalance} टोकन और चाहिए प्रीमियम बीज के लिए`
              : `${nextMilestone - currentBalance} more tokens needed for premium seeds`
            }
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 mt-6">
          <Button 
            className="flex-1"
            onClick={handleRedeemTokens}
            data-testid="button-redeem-tokens"
          >
            <Coins className="w-4 h-4 mr-2" />
            {language === 'hi' ? 'टोकन भुनाएं' : 'Redeem Tokens'}
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={handleViewHistory}
            data-testid="button-view-history"
          >
            {language === 'hi' ? 'इतिहास देखें' : 'View History'}
          </Button>
        </div>
      </Card>

      {/* Ways to Earn */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">
          {language === 'hi' ? 'टोकन कमाने के तरीके' : 'Ways to Earn Tokens'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-agricultural-green/5 border border-agricultural-green/20">
            <Leaf className="w-8 h-8 text-agricultural-green" />
            <div>
              <p className="font-medium text-foreground">
                {language === 'hi' ? 'पुआल बेचें' : 'Sell Straw'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'hi' ? '50 टोकन' : '50 tokens'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-agricultural-blue/5 border border-agricultural-blue/20">
            <Trophy className="w-8 h-8 text-agricultural-blue" />
            <div>
              <p className="font-medium text-foreground">
                {language === 'hi' ? 'AI सुझाव अपनाएं' : 'Follow AI Tips'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'hi' ? '25 टोकन' : '25 tokens'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-agricultural-gold/5 border border-agricultural-gold/20">
            <Gift className="w-8 h-8 text-agricultural-gold" />
            <div>
              <p className="font-medium text-foreground">
                {language === 'hi' ? 'फीडबैक दें' : 'Give Feedback'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'hi' ? '30 टोकन' : '30 tokens'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-agricultural-brown/5 border border-agricultural-brown/20">
            <Recycle className="w-8 h-8 text-agricultural-brown" />
            <div>
              <p className="font-medium text-foreground">
                {language === 'hi' ? 'नमूना साझा करें' : 'Share Samples'}
              </p>
              <p className="text-sm text-muted-foreground">
                {language === 'hi' ? '15 टोकन' : '15 tokens'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">
          {language === 'hi' ? 'हाल की गतिविधि' : 'Recent Activity'}
        </h3>
        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'earned' ? 'bg-agricultural-green/20 text-agricultural-green' : 'bg-muted text-muted-foreground'
                }`}>
                  {activity.icon}
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activity.date.toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className={`flex items-center font-semibold ${
                activity.type === 'earned' ? 'text-agricultural-green' : 'text-muted-foreground'
              }`}>
                {activity.type === 'earned' && <ArrowUp className="w-3 h-3 mr-1" />}
                {activity.amount > 0 ? '+' : ''}{activity.amount}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
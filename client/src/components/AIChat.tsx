import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, Mic, Send, X, Volume2, Languages } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  language?: string;
}

interface AIChatProps {
  language?: string;
}

export default function AIChat({ language = "en" }: AIChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: language === 'hi' 
        ? 'नमस्ते! मैं आपका कृषि सहायक हूं। मिट्टी, कीट-पतंगे, या मौसम के बारे में पूछें।'
        : 'Hello! I\'m your agricultural assistant. Ask me about soil health, pests, or weather.',
      timestamp: new Date(),
      language
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
      language
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: language === 'hi'
          ? 'यह बहुत अच्छा सवाल है! मिट्टी की जांच के लिए, pH स्तर 6.0-7.5 के बीच होना चाहिए। क्या आपको और जानकारी चाहिए?'
          : 'That\'s a great question! For soil testing, the pH level should be between 6.0-7.5. Would you like more specific recommendations?',
        timestamp: new Date(),
        language
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);

    console.log('Message sent:', inputValue);
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    console.log('Voice input toggled:', !isRecording);
  };

  const handlePlayAudio = (messageId: string) => {
    console.log('Playing audio for message:', messageId);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg"
          onClick={() => setIsOpen(true)}
          data-testid="button-chat-open"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
        <Badge className="absolute -top-1 -right-1 bg-agricultural-gold text-primary-foreground px-2 py-1 text-xs">
          AI
        </Badge>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className="w-80 h-96 flex flex-col shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">
              {language === 'hi' ? 'कृषि सहायक' : 'AgriTech Assistant'}
            </span>
            <Languages className="w-4 h-4" />
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            data-testid="button-chat-close"
            className="text-primary-foreground hover:bg-primary-foreground/10"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg text-sm ${
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p>{message.content}</p>
                  {message.type === 'bot' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1 h-auto ml-2 flex-shrink-0"
                      onClick={() => handlePlayAudio(message.id)}
                      data-testid={`button-audio-${message.id}`}
                    >
                      <Volume2 className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-muted text-muted-foreground p-3 rounded-lg text-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t">
          <div className="flex items-center space-x-2">
            <Button
              variant={isRecording ? "destructive" : "outline"}
              size="sm"
              onClick={handleVoiceInput}
              data-testid="button-voice-input"
            >
              <Mic className={`w-4 h-4 ${isRecording ? 'animate-pulse' : ''}`} />
            </Button>
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={language === 'hi' ? 'अपना सवाल लिखें...' : 'Ask about farming...'}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              data-testid="input-chat-message"
              className="flex-1"
            />
            <Button
              size="sm"
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              data-testid="button-send-message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
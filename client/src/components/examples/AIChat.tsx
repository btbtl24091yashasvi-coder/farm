import AIChat from '../AIChat';

export default function AIChatExample() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-primary mb-6">AI Chat Assistant</h2>
        <p className="text-muted-foreground mb-8">
          Click the chat button in the bottom-right corner to test the multilingual AI assistant.
        </p>
      </div>
      <AIChat language="en" />
    </div>
  );
}
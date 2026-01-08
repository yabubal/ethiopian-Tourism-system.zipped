import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ChatMessage {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      content: "Hello! I'm your Ethiopia travel assistant. How can I help you plan your Ethiopian adventure today? 🇪🇹",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatMutation = useMutation({
    mutationFn: async ({ message, sessionId }: { message: string; sessionId: string }) => {
      const response = await apiRequest("POST", "/api/chat", { message, sessionId });
      return response.json();
    },
    onSuccess: (data) => {
      const botMessage: ChatMessage = {
        id: Date.now().toString(),
        content: data.response,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    },
    onError: () => {
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        content: "I'm sorry, I'm experiencing technical difficulties. Please try again later.",
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim() || chatMutation.isPending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputMessage,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    chatMutation.mutate({ message: inputMessage, sessionId });
    setInputMessage("");
  };

  const handleQuickAction = (action: string) => {
    const quickMessages = {
      destinations: "What are the top destinations in Ethiopia?",
      weather: "What is the best time to visit Ethiopia?",
      visa: "What are the visa requirements for Ethiopia?",
    };

    const message = quickMessages[action as keyof typeof quickMessages];
    if (message) {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: message,
        isBot: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, userMessage]);
      chatMutation.mutate({ message, sessionId });
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50" data-testid="chatbot-container">
      {/* Chatbot Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-ethiopian-primary text-white shadow-lg hover:bg-ethiopian-primary/90 transition-all"
        data-testid="chatbot-toggle"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </Button>

      {/* Chatbot Window */}
      {isOpen && (
        <Card className="absolute bottom-16 right-0 w-80 h-96 shadow-2xl animate-in slide-in-from-bottom-5" data-testid="chatbot-window">
          <CardHeader className="bg-ethiopian-primary text-white p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div>
                  <h4 className="font-semibold">Ethiopia Travel Assistant</h4>
                  <p className="text-xs opacity-90">Online now</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 w-8 h-8"
                data-testid="chatbot-close"
              >
                <X size={16} />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col h-80 p-0">
            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50" data-testid="chat-messages">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                  data-testid={`message-${message.id}`}
                >
                  <div className={`flex items-start space-x-2 max-w-xs ${message.isBot ? "" : "flex-row-reverse space-x-reverse"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isBot ? "bg-ethiopian-primary" : "bg-gray-300"
                    }`}>
                      {message.isBot ? (
                        <Bot className="text-white" size={12} />
                      ) : (
                        <User className="text-gray-600" size={12} />
                      )}
                    </div>
                    <div className={`rounded-2xl px-4 py-2 shadow-sm ${
                      message.isBot
                        ? "bg-white rounded-tl-none"
                        : "bg-ethiopian-primary text-white rounded-br-none"
                    }`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Quick Action Buttons - Show only after welcome message */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 ml-10">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-ethiopian-cream text-ethiopian-primary border-ethiopian-primary hover:bg-ethiopian-primary hover:text-white"
                    onClick={() => handleQuickAction("destinations")}
                    data-testid="quick-action-destinations"
                  >
                    🏛️ Top Destinations
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-ethiopian-cream text-ethiopian-primary border-ethiopian-primary hover:bg-ethiopian-primary hover:text-white"
                    onClick={() => handleQuickAction("weather")}
                    data-testid="quick-action-weather"
                  >
                    🌤️ Best Time to Visit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs bg-ethiopian-cream text-ethiopian-primary border-ethiopian-primary hover:bg-ethiopian-primary hover:text-white"
                    onClick={() => handleQuickAction("visa")}
                    data-testid="quick-action-visa"
                  >
                    📋 Visa Information
                  </Button>
                </div>
              )}

              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2 max-w-xs">
                    <div className="w-8 h-8 bg-ethiopian-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="text-white" size={12} />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-none px-4 py-2 shadow-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <Input
                  type="text"
                  placeholder="Ask about Ethiopia travel..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 text-sm"
                  disabled={chatMutation.isPending}
                  data-testid="chat-input"
                />
                <Button
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || chatMutation.isPending}
                  className="bg-ethiopian-primary text-white hover:bg-ethiopian-primary/90 w-8 h-8"
                  data-testid="send-message"
                >
                  <Send size={12} />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

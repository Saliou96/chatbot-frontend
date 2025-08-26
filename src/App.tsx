import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

interface ChatMessage {
  id: string;
  prompt: string;
  answer: string;
  createdAt: string;
  isUser: boolean;
}

function App() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Charger l'historique des messages
    const loadHistory = async () => {
      try {
        const res = await axios.get("/api/chat/history");
        const formattedMessages: ChatMessage[] = [];
        
        res.data.forEach((msg: any) => {
          // Ajouter le message de l'utilisateur
          if (msg.prompt) {
            formattedMessages.push({
              id: `${msg.id || Date.now()}-user`,
              prompt: msg.prompt,
              answer: "",
              createdAt: msg.createdAt,
              isUser: true
            });
          }
          
          // Ajouter la réponse du bot
          if (msg.answer) {
            formattedMessages.push({
              id: `${msg.id || Date.now()}-bot`,
              prompt: "",
              answer: msg.answer,
              createdAt: msg.createdAt,
              isUser: false
            });
          }
        });
        
        setMessages(formattedMessages);
      } catch (error) {
        console.error("Erreur lors du chargement de l'historique:", error);
      }
    };
    
    loadHistory();
  }, []);

  const sendMessage = async () => {
    if (!prompt.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      prompt: prompt,
      answer: "",
      createdAt: new Date().toISOString(),
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);
    setPrompt("");
    setIsLoading(true);

    try {
      const res = await axios.post("/api/chat/ask", { prompt });
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        prompt: "",
        answer: res.data.answer || res.data,
        createdAt: new Date().toISOString(),
        isUser: false
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Erreur lors de l'envoi du message:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        prompt: "",
        answer: "Désolé, une erreur s'est produite. Veuillez réessayer.",
        createdAt: new Date().toISOString(),
        isUser: false
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-avatar">🤖</div>
          <div className="chat-header-text">
            <h3>Assistant IA</h3>
            <span className="status">En ligne</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.length === 0 && !isLoading && (
          <div className="welcome-message">
            <div className="welcome-icon">👋</div>
            <h2>Bonjour !</h2>
            <p>Je suis votre assistant IA. Comment puis-je vous aider aujourd'hui ?</p>
          </div>
        )}
        
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}>
            <div className="message-content">
              {message.isUser ? (
                <div className="message-bubble user-bubble">
                  <p>{message.prompt}</p>
                  <span className="message-time">{formatTime(message.createdAt)}</span>
                </div>
              ) : (
                <div className="message-bubble bot-bubble">
                  <p>{message.answer}</p>
                  <span className="message-time">{formatTime(message.createdAt)}</span>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="message-bubble bot-bubble">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Tapez votre message..."
            className="chat-input"
            rows={1}
            disabled={isLoading}
          />
          <button 
            onClick={sendMessage} 
            className="send-button"
            disabled={!prompt.trim() || isLoading}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

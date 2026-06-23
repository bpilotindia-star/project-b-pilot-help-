import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MessageSquare, Send, X, Bot, User, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { guides } from './data/guides';

const API_KEY = "AIzaSyBBmyLZtl6-FsCPHJWpgpb_VKgfw8dfS-g";
const genAI = new GoogleGenerativeAI(API_KEY);

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your Bpilot AI assistant. How can I help you with the pharmacy management system today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      const systemContext = `
        You are a helpful support assistant for Bpilot Pharmacy Management Software.
        Knowledge Base:
        ${JSON.stringify(guides.map(g => ({ 
          id: g.id,
          title: g.title, 
          description: g.description,
          steps: g.steps.map(s => ({ title: s.title, description: s.description }))
        })))}
        
        Guidelines:
        1. Answer based ONLY on the knowledge base provided above.
        2. When answering about a specific module, ALWAYS include a link in this format: [View Guide](https://support.bpilot.in/?guide=\${guide_id})
        3. Be very specific about the steps. List them clearly.
        4. If the user asks in Hindi, answer in Hindi but keep the technical terms in English where appropriate.
        5. If you don't know the answer, politely ask them to contact human support at +91-7488574998 or email at bpilotindia@gmail.com.
      `;

      const prompt = `${systemContext}\n\nUser: ${userMessage}\nAssistant:`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        className={`ai-toggle-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && <span className="btn-badge">AI</span>}
      </button>

      {/* Chat Window */}
      <div className={`ai-chat-window ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="header-info">
            <div className="bot-avatar">
              <Bot size={20} />
            </div>
            <div>
              <h3>Bpilot AI Support</h3>
              <p>Online</p>
            </div>
          </div>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="chat-messages" ref={scrollRef}>
          {messages.map((msg, index) => (
            <div key={index} className={`message-wrapper ${msg.role}`}>
              <div className="message-icon">
                {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="message-content">
                {msg.role === 'assistant' ? (
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="message-wrapper assistant">
              <div className="message-icon">
                <Bot size={16} />
              </div>
              <div className="message-content loading">
                <Loader2 className="animate-spin" size={16} />
                <span>Thinking...</span>
              </div>
            </div>
          )}
        </div>

        <div className="chat-input-container">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="send-btn" onClick={handleSend} disabled={isLoading}>
            <Send size={20} />
          </button>
        </div>
      </div>
    </>
  );
};

export default AiAssistant;

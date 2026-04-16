import React, { useState } from 'react';
import { Bot, X, Send, ScanText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello! I am your Pharmacy Copilot. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    
    const query = input.toLowerCase();
    setInput('');

    // Mock AI Response based on keywords
    setTimeout(() => {
      let aiText = "I'm sorry, I don't have information on that. Can you try asking about inventory or dosage?";
      
      if (query.includes('low stock') || query.includes('inventory')) {
        aiText = "Based on current inventory, Amoxicillin 250mg is low on stock (20 units remaining).";
      } else if (query.includes('paracetamol')) {
        aiText = "Paracetamol 500mg: Available stock is 150 units. Standard dosage is 1-2 tablets every 4-6 hours.";
      } else if (query.includes('sale') || query.includes('pos')) {
        aiText = "To add a new sale, you can use the Quick Actions menu in the Navbar or navigate to the POS / Billing section.";
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiText }]);
    }, 600);
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 bg-brand-yellow rounded-full shadow-xl flex items-center justify-center text-action-black z-50 border-2 border-action-black hover:bg-yellow-400"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
      >
        <Bot className="w-8 h-8" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-2xl z-50 border-2 border-gray-200 overflow-hidden flex flex-col"
            style={{ height: '500px' }}
          >
            {/* Header */}
            <div className="bg-brand-yellow p-4 flex items-center justify-between border-b-2 border-action-black shrink-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-brand-yellow">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-action-black text-lg">Pharmacy Copilot</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-action-black hover:bg-black/10 rounded-full p-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] p-3 rounded-2xl font-medium text-sm ${
                      msg.sender === 'user' 
                        ? 'bg-action-black text-white rounded-br-none' 
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t-2 border-gray-200 shrink-0">
              <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
                <input
                  type="text"
                  placeholder="Ask about inventory, dosages..."
                  className="flex-1 bg-transparent focus:outline-none text-sm text-action-black font-medium"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button 
                  onClick={handleSend}
                  className="ml-2 text-action-blue hover:text-blue-700"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-center mt-2 space-x-1 text-[10px] text-gray-400 font-bold uppercase">
                <ScanText className="w-3 h-3" />
                <span>AI Generated Content may be inaccurate</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;

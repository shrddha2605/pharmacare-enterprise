import React, { useState, useEffect } from 'react';
import { Search, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SmartSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isFocused, setIsFocused] = useState(false);

  // Mock Database for B2C
  const mockDatabase = [
    { id: 1, name: 'Paracetamol 500mg', type: 'Fever & Pain', match: 'Fever, Headache, Pain' },
    { id: 2, name: 'Cetirizine 10mg', type: 'Allergy', match: 'Cold, Sneezing, Allergy, Itching' },
    { id: 3, name: 'Vitamin C + Zinc', type: 'Supplement', match: 'Immunity, Weakness, Cough' },
    { id: 4, name: 'Ibuprofen 400mg', type: 'Pain Relief', match: 'Body Ache, Joint Pain, Swelling' },
    { id: 5, name: 'Amoxicillin 250mg', type: 'Antibiotic', match: 'Infection, Sore Throat' },
  ];

  useEffect(() => {
    if (query.trim().length > 1) {
      const q = query.toLowerCase();
      const filtered = mockDatabase.filter(
        item => item.name.toLowerCase().includes(q) || item.match.toLowerCase().includes(q)
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className={`relative flex items-center bg-white border-2 rounded-2xl transition-all ${
          isFocused ? 'border-action-black shadow-[4px_4px_0px_#FFD101]' : 'border-gray-300'
        }`}
      >
        <Search className="w-6 h-6 text-gray-400 absolute left-4" />
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search by medicine name or symptoms (e.g., 'Fever', 'Pain')..."
          className="w-full py-4 pl-14 pr-4 bg-transparent outline-none font-bold text-action-black placeholder-gray-400 rounded-2xl"
        />
        <div className="absolute right-3 flex items-center space-x-1 px-2 py-1 bg-brand-lightYellow border border-brand-yellow rounded text-[10px] font-black uppercase text-action-black">
          <Sparkles className="w-3 h-3 mr-1 text-action-black" />
          AI Search
        </div>
      </div>

      <AnimatePresence>
        {isFocused && query.length > 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-16 left-0 w-full bg-white border-2 border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden"
          >
            {results.length > 0 ? (
              <ul className="divide-y-2 divide-gray-100">
                <li className="px-4 py-2 bg-gray-50 text-xs font-black uppercase tracking-wider text-gray-500">
                  Smart Suggestions
                </li>
                {results.map((item) => (
                  <li key={item.id} className="p-4 hover:bg-slate-50 cursor-pointer transition">
                    <div className="flex justify-between items-center">
                      <span className="font-extrabold text-action-black">{item.name}</span>
                      <span className="text-xs font-bold px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {item.type}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-gray-400 mt-1 flex items-center">
                       <AlertCircle className="w-3 h-3 mr-1" /> Matches: {item.match}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-6 text-center text-gray-500 font-medium">
                No medicines found for your symptoms. <br/>
                <span className="text-action-blue font-bold cursor-pointer hover:underline">Consult a Doctor Online?</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SmartSearch;

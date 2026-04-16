import React from 'react';
import SmartSearch from '../../components/SmartSearch';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppData } from '../../context/AppDataContext';

const Shop = () => {
  const { inventory, wishlist, toggleWishlist, addToCart } = useAppData();
  
  const categories = ['All', 'Fever & Pain', 'Cough & Cold', 'Vitamins', 'Diabetes', 'First Aid'];
  
  const recommendedMedicines = inventory.slice(0, 4); // Pull first 4 live inventory items

  return (
    <div className="space-y-12">
      {/* Search Header */}
      <div className="text-center space-y-6 pt-8">
        <h1 className="text-4xl md:text-5xl font-black text-action-black">
          What are your <span className="text-brand-yellow drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">Symptoms?</span>
        </h1>
        <p className="text-lg font-medium text-gray-500 max-w-2xl mx-auto">
          Type your symptoms or the exact medicine name below. Our AI recommendation engine will suggest the best fit.
        </p>
        <SmartSearch />
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-2xl font-extrabold text-action-black mb-6">Browse Categories</h2>
        <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              className={`whitespace-nowrap px-6 py-2 rounded-full font-bold transition-all border-2 ${
                idx === 0 
                  ? 'bg-action-black text-white border-action-black shadow-[2px_2px_0px_#FFD101]' 
                  : 'bg-white text-gray-500 border-gray-200 hover:border-action-black hover:text-action-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-action-black flex items-center">
            🔥 Trending Recommendations
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedMedicines.map((med, idx) => {
            const inWishlist = wishlist.some(item => item.id === med.id);
            return (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              key={med.id} 
              className="bg-white p-5 rounded-2xl border-2 border-gray-200 hover:border-brand-yellow hover:shadow-[6px_6px_0px_#FFD101] transition-all group relative"
            >
              <button 
                onClick={() => toggleWishlist(med)}
                className={`absolute top-4 right-4 transition ${inWishlist ? 'text-action-red' : 'text-gray-300 hover:text-action-red'}`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
              
              <div className="w-full h-32 bg-slate-50 border-2 border-gray-100 rounded-xl mb-4 flex items-center justify-center">
                 <span className="text-4xl">💊</span>
              </div>
              
              <div className="flex items-center space-x-1 text-brand-yellow mb-2">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-action-black text-xs font-bold">4.8</span>
                <span className="text-gray-400 text-xs font-bold ml-1">• {med.category}</span>
              </div>
              
              <h3 className="font-extrabold text-lg text-action-black mb-1">{med.name}</h3>
              <p className="text-action-blue font-black text-xl mb-4">${typeof med.price === 'number' ? med.price.toFixed(2) : med.price}</p>
              
              <button onClick={() => addToCart(med)} className="w-full flex items-center justify-center bg-white text-action-black border-2 border-action-black py-2 rounded-lg font-bold hover:bg-action-black hover:text-brand-yellow transition group-hover:shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart
              </button>
            </motion.div>
          )})}
        </div>
      </div>

      {/* Upload Prescription CTA */}
      <div className="bg-brand-lightYellow border-4 border-brand-yellow rounded-[30px] p-8 md:p-12 text-center md:flex md:items-center md:justify-between md:text-left shadow-[8px_8px_0px_#FFD101]">
         <div>
           <h3 className="text-3xl font-black text-action-black mb-2">Have a Doctor's Prescription?</h3>
           <p className="text-action-black font-medium text-lg">Upload your prescription and we will automatically create your cart.</p>
         </div>
         <button className="mt-6 md:mt-0 bg-action-black text-white px-8 py-4 rounded-xl font-bold border-2 border-action-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition">
           Upload Prescription
         </button>
      </div>

    </div>
  );
};

export default Shop;

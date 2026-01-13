
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface IntroScreenProps {
  onEnter: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onEnter }) => {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-[#121315] text-gray-300 overflow-hidden p-4">
      <div className="relative flex flex-col items-center justify-center text-center animate-fadeIn">
        <div className="absolute w-24 h-24 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <h1 className="text-5xl md:text-7xl font-serif text-gray-200 tracking-wider">What is real?</h1>
        <p className="text-sm text-gray-500 tracking-[0.3em] uppercase mt-4">Inquiry I</p>
        
        <button 
          onClick={onEnter} 
          className="group flex items-center justify-center gap-2 px-8 py-3 mt-24 text-sm font-medium text-gray-400 border border-gray-700 rounded-full hover:border-gray-500 hover:text-white transition-colors duration-300"
        >
          STEP INWARD
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={16}/>
        </button>
      </div>
       <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 2.5s ease-out forwards;
        }
        @keyframes pulse-slow {
            0%, 100% { opacity: 0.1; }
            50% { opacity: 0.2; }
        }
        .animate-pulse-slow {
            animation: pulse-slow 5s infinite;
        }
       `}</style>
    </div>
  );
};

export default IntroScreen;

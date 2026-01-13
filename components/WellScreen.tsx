
import React from 'react';
import type { Thread } from '../types';

interface WellScreenProps {
  savedItems: (Thread & { source: string })[];
}

const WellScreen: React.FC<WellScreenProps> = ({ savedItems }) => {
  return (
    <div className="w-full h-full flex flex-col bg-cover bg-center animate-fade-in custom-scroll overflow-y-auto" style={{backgroundImage: "url('https://images.unsplash.com/photo-1530519172404-37d61f398782?q=80&w=1974&auto=format&fit=crop')"}}>
        <div className="w-full h-full bg-black/70 backdrop-blur-sm">
           <div className="text-center my-8 p-6">
                <h1 className="text-3xl font-serif text-white">The Well</h1>
                <p className="text-gray-500 mt-1">A collection of your saved reflections</p>
            </div>

          {savedItems.length === 0 ? (
            <div className="flex-grow flex items-center justify-center text-gray-500 px-6 text-center">
              <p>Save insights from your journey to gather them here.</p>
            </div>
          ) : (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedItems.map((item, index) => (
                <div 
                    key={index} 
                    className="border border-gray-800 rounded-lg p-4 bg-black/40 flex flex-col gap-3 animate-float-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                >
                  <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold">{item.worldview}</p>
                  <blockquote className="text-gray-300 italic">"{item.quote}"</blockquote>
                  <p className="text-sm text-gray-500 border-t border-gray-800 pt-3 mt-auto">From your exploration of <span className="text-gray-400 font-semibold">{item.source}</span></p>
                </div>
              ))}
            </div>
          )}
        </div>
    </div>
  );
};

export default WellScreen;

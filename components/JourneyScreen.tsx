
import React from 'react';
import type { WorldviewNode } from '../types';
import { WorldviewIcon } from './icons';

interface JourneyScreenProps {
  history: WorldviewNode[];
  onSelect: (node: WorldviewNode) => void;
}

const JourneyScreen: React.FC<JourneyScreenProps> = ({ history, onSelect }) => {
  return (
    <div className="w-full h-full flex flex-col items-center p-6 bg-[#121315] animate-fade-in custom-scroll overflow-y-auto">
       <div className="text-center my-8">
            <h1 className="text-3xl font-serif text-white">Your Journey</h1>
            <p className="text-gray-500 mt-1">A thread of your inquiry</p>
        </div>

      {history.length === 0 ? (
        <div className="flex-grow flex items-center justify-center text-gray-500">
          <p>Your journey will be recorded here as you explore.</p>
        </div>
      ) : (
        <div className="relative w-full max-w-sm border-l-2 border-gray-700/50 pl-10 space-y-12 py-4 thread-glow">
          {history.map((node) => (
            <div key={node.id} className="relative cursor-pointer group" onClick={() => onSelect(node)}>
              <div className="absolute -left-[49px] top-0 w-8 h-8 bg-gray-800 border-2 border-gray-600 rounded-full flex items-center justify-center transition-colors duration-300 group-hover:border-white">
                  <WorldviewIcon name={node.data.icon} className="text-gray-400" size={16}/>
              </div>
              <p className="text-lg font-serif text-gray-300 group-hover:text-white transition-colors">{node.name.replace(' Orientation', '')}</p>
              <p className="text-sm text-gray-500 mt-1 group-hover:text-gray-300 transition-colors">"{node.data.quote || node.data.description}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JourneyScreen;

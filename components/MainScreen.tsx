
import React from 'react';
import type { WorldviewNode } from '../types';
import { Compass, MoreHorizontal, ChevronDown } from 'lucide-react';
import { WorldviewIcon } from './icons';

interface MainScreenProps {
  lineages: WorldviewNode[];
  onSelect: (node: WorldviewNode) => void;
}

const LineageCard: React.FC<{ node: WorldviewNode; onSelect: (node: WorldviewNode) => void; index: number }> = ({ node, onSelect, index }) => {
  return (
    <div 
      className="h-full w-full rounded-2xl p-6 flex flex-col justify-between card-backdrop cursor-pointer group transition-all duration-300 hover:border-white/20"
      onClick={() => onSelect(node)}
    >
        <div className="flex justify-between items-start text-white">
            <p className="text-xs uppercase tracking-widest text-gray-400">Lineage {String(index + 1).padStart(2, '0')}</p>
            <WorldviewIcon name={node.data.icon} className="text-gray-400 group-hover:text-white transition-colors" />
        </div>
        <div className="text-white">
            <h2 className="text-4xl font-serif mt-1">{node.name.replace(' Orientation', '')}</h2>
            <p className="text-gray-300 mt-2 text-sm leading-relaxed">{node.data.quote || node.data.description}</p>
            <div className="flex items-center text-xs text-gray-400 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Tap to listen</span>
                <ChevronDown size={16}/>
            </div>
        </div>
    </div>
  );
};

const MainScreen: React.FC<MainScreenProps> = ({ lineages, onSelect }) => {
  return (
    <div className="w-full h-full flex flex-col bg-[#121315] animate-fade-in">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1483728642387-6c351b40b79b?q=80&w=2070&auto=format&fit=crop')"}}></div>
        <div className="absolute inset-0 bg-gradient-to-t-from-dark"></div>

      <header className="p-4 md:p-6 z-10 flex justify-between items-center text-white">
        <button className="p-2 rounded-full bg-black/30 backdrop-blur-sm"><Compass size={20}/></button>
        <div className="text-center">
            <h1 className="font-semibold">Elevation: 1,200ft</h1>
            <p className="text-xs text-gray-300 tracking-widest">CHAPTER II</p>
        </div>
        <button className="p-2 rounded-full bg-black/30 backdrop-blur-sm"><MoreHorizontal size={20}/></button>
      </header>

      <main className="relative flex-grow flex-1 overflow-y-auto snap-y snap-mandatory custom-scroll">
        {lineages.map((lineage, index) => (
             <div key={lineage.name} className="h-full w-full snap-center flex items-center justify-center p-4">
                <div className="h-[70%] w-full max-w-sm">
                    <LineageCard node={lineage} onSelect={onSelect} index={index}/>
                </div>
            </div>
        ))}
      </main>
    </div>
  );
};

export default MainScreen;


import React, { useEffect, useState } from 'react';
import type { WorldviewNode, Thread } from '../types';
import { ArrowLeft, Bookmark, Share2, ExternalLink, Infinity as InfinityIcon } from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { WorldviewIcon } from './icons';

interface DetailScreenProps {
  node: WorldviewNode;
  onBack: () => void;
  onSave: (thread: Thread, sourceNode: WorldviewNode) => void;
  isSaved: (thread: Thread) => boolean;
}

const DetailScreen: React.FC<DetailScreenProps> = ({ node, onBack, onSave, isSaved }) => {
    const [threads, setThreads] = useState<Thread[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchThreads = async () => {
            if (!node) return;
            setIsLoading(true);
            setError(null);
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const prompt = `For the philosophy of ${node.name}, whose core idea can be summarized as "${node.data.quote || node.data.description}", find 3 conceptual parallels or 'threads' in other major worldviews. For each thread, provide the name of the worldview, a relevant quote or concept from it, and a brief, insightful explanation of the connection.`;
                
                const response = await ai.models.generateContent({
                  model: 'gemini-3-flash-preview',
                  contents: prompt,
                  config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            threads: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        worldview: { type: Type.STRING },
                                        quote: { type: Type.STRING },
                                        connection: { type: Type.STRING }
                                    },
                                    required: ["worldview", "quote", "connection"]
                                }
                            }
                        }
                    }
                  }
                });

                const jsonStr = response.text.trim();
                const parsed = JSON.parse(jsonStr);
                setThreads(parsed.threads || []);
            } catch (err)
 {
                console.error("Error fetching threads:", err);
                setError("Could not weave threads of thought at this time.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchThreads();
    }, [node]);

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col bg-[#1E1F21] z-10 animate-fade-in">
      <header className="p-4 md:p-6 z-10 flex justify-between items-center text-white shrink-0">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-white/10"><ArrowLeft size={20}/></button>
        <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-white/10"><Bookmark size={20}/></button>
            <button className="p-2 rounded-full hover:bg-white/10"><Share2 size={20}/></button>
        </div>
      </header>

      <main className="flex-grow flex flex-col overflow-y-auto custom-scroll p-6 text-center">
        <div className="m-auto w-full max-w-2xl">
            <div className="flex justify-center items-center mb-6">
                <InfinityIcon size={20} className="text-gray-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-gray-200 leading-tight">"{node.data.quote || node.name}"</h1>
            {(node.data.quote_author) && <p className="text-gray-500 mt-4 font-serif text-sm tracking-widest">{node.data.quote_author.toUpperCase()}</p>}

            <div className="mt-20 text-left">
                <div className="flex items-center justify-center gap-4 mb-10">
                    <div className="w-16 h-px bg-gray-700"></div>
                    <h2 className="text-xs uppercase tracking-[0.3em] text-gray-500 font-semibold text-center shrink-0">Weaving Threads</h2>
                    <div className="w-16 h-px bg-gray-700"></div>
                </div>
                {isLoading && <p className="text-center text-gray-400 animate-pulse">Weaving threads of thought...</p>}
                {error && <p className="text-center text-red-400">{error}</p>}
                <div className="relative border-l-2 border-gray-700/50 pl-10 space-y-10">
                    {threads.map((thread, index) => (
                        <div key={index} className="relative">
                            <div className="absolute -left-[49px] top-0 w-8 h-8 bg-[#1E1F21] border-2 border-gray-600 rounded-full flex items-center justify-center">
                                <WorldviewIcon name={thread.worldview} className="text-gray-400" size={16}/>
                            </div>
                            <blockquote className="p-4 rounded-lg bg-[#282A2C] relative group">
                                <p className="text-xs uppercase tracking-widest text-teal-400 font-semibold">{thread.worldview}</p>
                                <p className="text-gray-300 italic mt-2">"{thread.quote}"</p>
                                 <button onClick={() => onSave(thread, node)} className="absolute top-2 right-2 p-1 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Bookmark size={16} className={isSaved(thread) ? 'fill-current text-white' : ''}/>
                                </button>
                            </blockquote>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default DetailScreen;

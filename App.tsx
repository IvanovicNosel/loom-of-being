
import React,
{
  useState,
  useMemo,
  useCallback
} from 'react';
import {
  initialData
} from './data/worldviews';
import type {
  WorldviewNode,
  RawNode,
  Thread
} from './types';
import IntroScreen from './components/IntroScreen';
import MainScreen from './components/MainScreen';
import DetailScreen from './components/DetailScreen';
import JourneyScreen from './components/JourneyScreen';
import WellScreen from './components/WellScreen';
import FooterNav from './components/FooterNav';

export type View = 'main' | 'journey' | 'well';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState < 'intro' | View > ('intro');
  const [selectedNode, setSelectedNode] = useState < WorldviewNode | null > (null);
  const [history, setHistory] = useState < WorldviewNode[] > ([]);
  const [savedItems, setSavedItems] = useState < (Thread & {
    source: string
  })[] > ([]);

  const transformData = useCallback((name: string, data: RawNode, idPrefix = 'root'): WorldviewNode => {
    const formattedName = name.replace(/_/g, ' ');
    const children: WorldviewNode[] = [];

    const childKeys: (keyof RawNode)[] = ['branches', 'subtypes', 'historical_lineages', 'examples'];

    childKeys.forEach(key => {
      if (data[key]) {
        const childData = data[key];
        if (Array.isArray(childData)) {
          childData.forEach((child, index) => {
            if (typeof child === 'string') {
              children.push({
                id: `${idPrefix}-${key}-${index}`,
                name: child.replace(/_/g, ' '),
                data: {},
                children: []
              });
            }
          });
        } else if (typeof childData === 'object') {
          Object.entries(childData).forEach(([childName, childNode]) => {
            children.push(transformData(childName, childNode as RawNode, `${idPrefix}-${childName}`));
          });
        }
      }
    });

    return {
      id: idPrefix,
      name: formattedName,
      data: {
        description: data.description,
        philosophical_attributes: data.philosophical_attributes,
        organizational_structure: data.organizational_structure,
        leads_to: data.leads_to,
        quote: data.quote,
        quote_author: data.quote_author,
        icon: data.icon,
      },
      children: children.length > 0 ? children : undefined,
    };
  }, []);

  const graphData = useMemo(() => transformData('Human_Metaphysical_Orientation', initialData.Human_Metaphysical_Orientation), [transformData]);

  const handleSelectNode = (node: WorldviewNode) => {
    setSelectedNode(node);
    setHistory(prev => {
      if (prev.find(item => item.id === node.id)) {
        return prev;
      }
      return [...prev, node];
    });
  };

  const handleBack = () => {
    setSelectedNode(null);
  }

  const handleSaveItem = useCallback((thread: Thread, sourceNode: WorldviewNode) => {
    setSavedItems(prev => {
      const exists = prev.some(item => item.quote === thread.quote && item.worldview === thread.worldview);
      if (exists) {
        return prev.filter(item => !(item.quote === thread.quote && item.worldview === thread.worldview));
      } else {
        return [...prev, { ...thread,
          source: sourceNode.name
        }];
      }
    });
  }, []);
  
  const isSaved = useCallback((thread: Thread) => {
     return savedItems.some(item => item.quote === thread.quote && item.worldview === thread.worldview);
  }, [savedItems]);

  const renderActiveView = () => {
    if (currentView === 'intro') return null;

    switch (currentView) {
      case 'main':
        return <MainScreen lineages = {
          graphData.children ?? []
        }
        onSelect = {
          handleSelectNode
        }
        />;
      case 'journey':
        return <JourneyScreen history = {
          history
        }
        onSelect = {
          handleSelectNode
        }
        />;
      case 'well':
        return <WellScreen savedItems = {
          savedItems
        }
        />;
      default:
        return null;
    }
  }

  if (currentView === 'intro') {
    return <IntroScreen onEnter = {
      () => setCurrentView('main')
    }
    />;
  }

  return (
    <div className = "w-screen h-screen overflow-hidden font-sans bg-[#121315] text-gray-300 flex flex-col" >
      <div className = "relative flex-grow h-full" > {
        renderActiveView()
      }
      {
        selectedNode && ( <
          DetailScreen node = {
            selectedNode
          }
          onBack = {
            handleBack
          }
          onSave = {
            handleSaveItem
          }
          isSaved = {
            isSaved
          }
          />
        )
      } </div> <
      FooterNav activeView = {
        currentView
      }
      onNavigate = {
        (view) => setCurrentView(view)
      }
      /> 
      </div>
  );
};

export default App;

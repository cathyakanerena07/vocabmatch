import { useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { INITIAL_DECKS, Deck, Card, calculateNextReview } from '@/data/initialDecks';
import { AdBanner } from '@/components/AdBanner';
import { HomeScreen } from '@/components/HomeScreen';
import { GameScreen } from '@/components/GameScreen';
import { EditorScreen } from '@/components/EditScreen';
import { SettingsScreen } from '@/components/SettingScreen';

type View = 'home' | 'play' | 'edit' | 'settings';

const Index = () => {
  const [decks, setDecks] = useLocalStorage<Deck[]>('vocab-match-v1', INITIAL_DECKS);
  const [view, setView] = useState<View>('home');
  const [activeDeck, setActiveDeck] = useState<Deck | null>(null);
  const [isSmartMode, setIsSmartMode] = useState(false);

  // Get all cards due for review
  const getReviewCards = (): Card[] => {
    const now = Date.now();
    const reviewCards: Card[] = [];
    
    decks.forEach(deck => {
      deck.cards.forEach(card => {
        if (!card.nextReview || card.nextReview <= now) {
          reviewCards.push({ ...card, sourceDeckId: deck.id });
        }
      });
    });
    
    return reviewCards;
  };

  // Start smart review mode
  const startSmartReview = () => {
    const cards = getReviewCards();
    if (cards.length === 0) return;
    
    setActiveDeck({
      id: 'smart-review',
      title: '本日の復習',
      description: '忘却曲線に基づいて厳選',
      colorClass: 'gradient-review',
      cards: cards
    });
    setIsSmartMode(true);
    setView('play');
  };

  // Start a specific deck
  const startDeck = (deckId: string) => {
    const deck = decks.find(d => d.id === deckId);
    if (deck) {
      setActiveDeck(deck);
      setIsSmartMode(false);
      setView('play');
    }
  };

  // Update card result after swipe
  const updateCardResult = (cardId: number, isCorrect: boolean, sourceDeckId?: string) => {
    setDecks(prevDecks => prevDecks.map(deck => {
      const targetDeckId = isSmartMode ? sourceDeckId : deck.id;
      if (deck.id !== targetDeckId) return deck;
      
      return {
        ...deck,
        cards: deck.cards.map(card => {
          if (card.id !== cardId) return card;
          const { level, nextReview } = calculateNextReview(card.level || 0, isCorrect);
          return { ...card, level, nextReview };
        })
      };
    }));
  };

  // Save deck updates
  const handleSaveDeck = (updatedDeck: Deck) => {
    setDecks(decks.map(d => d.id === updatedDeck.id ? updatedDeck : d));
    setActiveDeck(updatedDeck);
  };

  // Create new deck
  const handleCreateDeck = () => {
    const newDeck: Deck = {
      id: `deck-${Date.now()}`,
      title: '新しい単語帳',
      description: 'タップして編集',
      colorClass: 'gradient-deck-purple',
      cards: []
    };
    setDecks([...decks, newDeck]);
    setActiveDeck(newDeck);
    setView('edit');
  };

  // Delete deck
  const handleDeleteDeck = (deckId: string) => {
    setDecks(decks.filter(d => d.id !== deckId));
  };

  // Import JSON data
  const handleImport = (jsonString: string, targetDeckId: string) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!Array.isArray(parsed)) throw new Error("Format Error");

      if (targetDeckId === 'new') {
        const newDeck: Deck = {
          id: `deck-import-${Date.now()}`,
          title: 'インポートされた単語帳',
          description: 'JSONから作成',
          colorClass: 'gradient-deck-green',
          cards: parsed.map((c, i) => ({ 
            ...c, 
            id: Date.now() + i, 
            level: 0,
            nextReview: 0
          }))
        };
        setDecks([...decks, newDeck]);
        alert("新しいデッキとして作成しました！");
      } else {
        const targetDeckIndex = decks.findIndex(d => d.id === targetDeckId);
        if (targetDeckIndex === -1) return;
        
        const newCards: Card[] = parsed.map((c, i) => ({ 
          ...c, 
          id: Date.now() + i, 
          level: 0,
          nextReview: 0
        }));
        
        const updatedDecks = [...decks];
        updatedDecks[targetDeckIndex] = {
          ...updatedDecks[targetDeckIndex],
          cards: [...updatedDecks[targetDeckIndex].cards, ...newCards]
        };
        setDecks(updatedDecks);
        alert(`「${updatedDecks[targetDeckIndex].title}」に追加しました！`);
      }
    } catch (e) {
      alert("エラー: 正しいJSON形式ではありません");
    }
  };

  // Reset all data
  const handleReset = () => {
    if (window.confirm("全てのデータを削除してリセットしますか？")) {
      setDecks(INITIAL_DECKS);
      try { 
        localStorage.removeItem('vocab-match-v1'); 
      } catch(e) {
        console.error('Failed to clear localStorage:', e);
      }
      setView('home');
    }
  };

  return (
    <div className="w-full h-screen bg-background overflow-hidden relative flex flex-col">
      {/* Main content area */}
      <div className="flex-1 w-full overflow-hidden relative">
        {view === 'home' && (
          <HomeScreen 
            decks={decks}
            reviewCount={getReviewCards().length}
            onStartSmart={startSmartReview}
            onPlay={startDeck}
            onEdit={(id) => { 
              setActiveDeck(decks.find(d => d.id === id) || null); 
              setView('edit'); 
            }}
            onCreate={handleCreateDeck}
            onDelete={handleDeleteDeck}
            onOpenSettings={() => setView('settings')}
          />
        )}
        
        {view === 'play' && activeDeck && (
          <GameScreen 
            deck={activeDeck}
            isSmartMode={isSmartMode}
            onResult={updateCardResult}
            onBack={() => setView('home')}
          />
        )}
        
        {view === 'edit' && activeDeck && (
          <EditorScreen 
            deck={activeDeck}
            onSave={handleSaveDeck}
            onBack={() => setView('home')}
          />
        )}
        
        {view === 'settings' && (
          <SettingsScreen 
            decks={decks}
            onImport={handleImport}
            onReset={handleReset}
            onBack={() => setView('home')}
          />
        )}
      </div>
      
      {/* Fixed Ad Banner at bottom */}
      <AdBanner />
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7771672704356273"
     crossOrigin="anonymous"></script>
    </div>
  );
};

export default Index;

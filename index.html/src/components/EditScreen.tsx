import { useState } from 'react';
import { ArrowLeft, Plus } from 'lucide-react';
import { Card, Deck } from '@/data/initialDecks';
import { SwipeableItem } from './SwipeableItem';

interface EditorScreenProps {
  deck: Deck;
  onSave: (deck: Deck) => void;
  onBack: () => void;
}

export function EditorScreen({ deck, onSave, onBack }: EditorScreenProps) {
  const [formData, setFormData] = useState({
    word: '',
    meaning: '',
    example: '',
    pronunciation: ''
  });

  const addCard = () => {
    if (!formData.word || !formData.meaning) return;
    
    const newCard: Card = {
      ...formData,
      id: Date.now(),
      level: 0,
      nextReview: 0
    };
    
    onSave({ ...deck, cards: [...deck.cards, newCard] });
    setFormData({ word: '', meaning: '', example: '', pronunciation: '' });
  };

  const deleteCard = (cardId: number) => {
    onSave({ ...deck, cards: deck.cards.filter(c => c.id !== cardId) });
  };

  return (
    <div className="w-full h-full bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card p-4 pt-8 border-b border-border flex items-center gap-4 deck-shadow z-10 sticky top-0">
        <button onClick={onBack}>
          <ArrowLeft size={24} className="text-foreground"/>
        </button>
        <input 
          value={deck.title} 
          onChange={(e) => onSave({ ...deck, title: e.target.value })} 
          className="font-bold text-xl outline-none w-full text-foreground bg-transparent" 
          placeholder="単語帳の名前"
        />
      </div>
      
      {/* Content */}
      <div className="p-4 overflow-y-auto pb-20 flex-1">
        {/* Add new word form */}
        <div className="bg-card p-4 rounded-xl deck-shadow mb-6 border border-primary/10">
          <h3 className="text-xs font-bold text-primary mb-3 flex items-center gap-1">
            <Plus size={12}/> 新しい単語
          </h3>
          <div className="space-y-3">
            <input 
              placeholder="Word (単語)" 
              className="w-full p-3 bg-muted rounded-xl border-none outline-none font-bold text-foreground placeholder:text-muted-foreground" 
              value={formData.word} 
              onChange={e => setFormData({...formData, word: e.target.value})} 
            />
            <div className="flex gap-2">
              <input 
                placeholder="発音" 
                className="w-1/2 p-3 bg-muted rounded-xl border-none outline-none text-sm text-foreground placeholder:text-muted-foreground" 
                value={formData.pronunciation} 
                onChange={e => setFormData({...formData, pronunciation: e.target.value})} 
              />
              <input 
                placeholder="意味" 
                className="w-1/2 p-3 bg-muted rounded-xl border-none outline-none text-sm font-bold text-foreground placeholder:text-muted-foreground" 
                value={formData.meaning} 
                onChange={e => setFormData({...formData, meaning: e.target.value})} 
              />
            </div>
            <input 
              placeholder="例文" 
              className="w-full p-3 bg-muted rounded-xl border-none outline-none text-sm text-foreground placeholder:text-muted-foreground" 
              value={formData.example} 
              onChange={e => setFormData({...formData, example: e.target.value})} 
            />
            <button 
              onClick={addCard} 
              disabled={!formData.word || !formData.meaning} 
              className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
            >
              追加
            </button>
          </div>
        </div>

        {/* Word list */}
        <div className="flex flex-col">
          {deck.cards.length === 0 && (
            <div className="text-center text-muted-foreground text-sm py-4">
              単語がありません
            </div>
          )}
          {deck.cards.slice().reverse().map(card => (
            <SwipeableItem 
              key={card.id} 
              onDelete={() => deleteCard(card.id)}
              confirmMessage={`「${card.word}」を削除しますか？`}
            >
              <div className="bg-card p-4 border border-border deck-shadow flex justify-between items-center rounded-2xl">
                <div>
                  <span className="font-bold block text-lg text-foreground">
                    {card.word}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground font-bold">
                      {card.meaning}
                    </span>
                    <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      Lv.{card.level || 0}
                    </span>
                  </div>
                </div>
                <div className="text-muted-foreground/30 text-[10px]">
                  ← スワイプ
                </div>
              </div>
            </SwipeableItem>
          ))}
        </div>
      </div>
    </div>
  );
}

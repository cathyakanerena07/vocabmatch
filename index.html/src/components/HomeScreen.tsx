import { Settings, Plus, BookOpen, Zap, Clock, Play, Edit2, AlertCircle } from 'lucide-react';
import { Deck } from '@/data/initialDecks';
import { SwipeableItem } from './SwipeableItem';
import { motion } from 'framer-motion';

interface HomeScreenProps {
  decks: Deck[];
  reviewCount: number;
  onStartSmart: () => void;
  onPlay: (deckId: string) => void;
  onEdit: (deckId: string) => void;
  onCreate: () => void;
  onDelete: (deckId: string) => void;
  onOpenSettings: () => void;
}

export function HomeScreen({
  decks,
  reviewCount,
  onStartSmart,
  onPlay,
  onEdit,
  onCreate,
  onDelete,
  onOpenSettings
}: HomeScreenProps) {
  return (
    <div className="w-full h-full flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card px-6 pt-12 pb-4 border-b border-border flex justify-between items-center z-10 sticky top-0 deck-shadow">
        <button 
          onClick={onOpenSettings} 
          className="p-2 text-muted-foreground hover:bg-accent rounded-full transition-colors"
        >
          <Settings size={24} />
        </button>
        <h1 className="text-xl font-black text-foreground flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" /> VocabMatch
        </h1>
        <button 
          onClick={onCreate} 
          className="bg-primary/10 text-primary p-2 rounded-full hover:bg-primary/20 transition-colors"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
        {/* Smart Review Banner */}
        <div>
          <h2 className="text-xs font-bold text-muted-foreground mb-3 px-2 flex items-center gap-2">
            <Zap size={14} className="text-yellow-500"/> 本日の復習
          </h2>
          <motion.div 
            onClick={reviewCount > 0 ? onStartSmart : undefined}
            whileTap={reviewCount > 0 ? { scale: 0.98 } : undefined}
            className={`relative w-full rounded-2xl p-6 shadow-lg border border-white/20 overflow-hidden cursor-pointer transition-all ${
              reviewCount > 0 
                ? 'gradient-review text-primary-foreground' 
                : 'bg-muted cursor-not-allowed text-muted-foreground'
            }`}
          >
            <div className="relative z-10 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold mb-1">復習モード</h3>
                <p className={`text-xs opacity-90 ${reviewCount > 0 ? 'text-white/80' : ''}`}>
                  {reviewCount > 0 ? '忘却曲線に基づいて出題' : '現在、復習対象はありません'}
                </p>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-black">{reviewCount}</span>
                <span className="text-[10px] font-bold opacity-80">CARDS</span>
              </div>
            </div>
            {reviewCount > 0 && (
              <div className="mt-4 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-2 rounded-full backdrop-blur-sm">
                <Play size={12} fill="currentColor" /> セッション開始
              </div>
            )}
          </motion.div>
        </div>

        {/* Deck List */}
        <div>
          <h2 className="text-xs font-bold text-muted-foreground mb-3 px-2 flex items-center gap-2">
            <Clock size={14} className="text-primary"/> あなたのデッキ
          </h2>
          <div className="flex flex-col">
            {decks.length === 0 && (
              <div className="text-center py-8 text-muted-foreground text-sm">
                デッキがありません
              </div>
            )}
            {decks.map((deck) => {
              const reviewCards = deck.cards.filter(c => !c.nextReview || c.nextReview <= Date.now());
              return (
                <SwipeableItem 
                  key={deck.id} 
                  onDelete={() => onDelete(deck.id)} 
                  confirmMessage={`「${deck.title}」を削除してもよろしいですか？`}
                >
                  <div className="group bg-card p-5 border border-border deck-shadow rounded-2xl relative overflow-hidden">
                    {/* Color indicator */}
                    <div className={`absolute left-0 top-0 w-1.5 h-full ${deck.colorClass}`} />
                    
                    <div className="flex justify-between items-start mb-2 pl-3">
                      <h3 className="text-lg font-bold text-foreground truncate pr-2">
                        {deck.title}
                      </h3>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onEdit(deck.id); }} 
                        className="p-2 text-muted-foreground/50 hover:text-primary rounded-full hover:bg-accent z-10"
                      >
                        <Edit2 size={16}/>
                      </button>
                    </div>
                    
                    <p className="text-muted-foreground text-xs pl-3 mb-4 line-clamp-1">
                      {deck.description}
                    </p>
                    
                    <div className="flex items-center justify-between pl-3 mt-2">
                      <div className="flex gap-2">
                        <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-1 rounded-md">
                          {deck.cards.length}語
                        </span>
                        {reviewCards.length > 0 && (
                          <span className="text-xs font-bold text-destructive bg-destructive/10 px-2 py-1 rounded-md flex items-center gap-1">
                            <AlertCircle size={10} /> {reviewCards.length}
                          </span>
                        )}
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onPlay(deck.id); }} 
                        className="p-2 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors z-10"
                      >
                        <Play size={20} fill="currentColor" />
                      </button>
                    </div>
                    
                    <div className="absolute bottom-1 right-2 text-[8px] text-muted-foreground/30">
                      ← スワイプで削除
                    </div>
                  </div>
                </SwipeableItem>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
